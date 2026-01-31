from typing import List, TypeVar, Generic, Type, Optional
from pydantic import BaseModel
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.future import select
from sqlalchemy import update as sqlalchemy_update, delete as sqlalchemy_delete, func
from sqlalchemy.orm import selectinload
from loguru import logger
from sqlalchemy.ext.asyncio import AsyncSession
from .database import Base


T = TypeVar("T", bound=Base)


class BaseDAO(Generic[T]):
    model: Type[T] = None

    def __init__(self, session: AsyncSession):
        self._session = session
        if self.model is None:
            raise ValueError("Модель должна быть указана в дочернем классе")

    async def get(self, id: int) -> Optional[T]:
        """✅ Основной метод get по ID с joined ролью"""
        try:
            from sqlalchemy.orm import joinedload
            query = select(self.model).options(joinedload("*")).filter_by(id=id)
            result = await self._session.execute(query)
            record = result.scalar_one_or_none()
            logger.info(f"Запись {self.model.__name__} с ID {id} {'найдена' if record else 'не найдена'}")
            return record
        except SQLAlchemyError as e:
            logger.error(f"Ошибка при поиске записи с ID {id}: {e}")
            raise

    async def find_one_or_none_by_id(self, data_id: int) -> Optional[T]:
        return await self.get(data_id)

    async def find_one_or_none(self, filters: BaseModel) -> Optional[T]:
        """Поиск по любым фильтрам (email и т.д.)"""
        filter_dict = filters.model_dump(exclude_unset=True)
        logger.info(f"Поиск одной записи {self.model.__name__} по фильтрам: {filter_dict}")
        try:
            query = select(self.model).filter_by(**filter_dict)
            result = await self._session.execute(query)
            record = result.scalar_one_or_none()
            logger.info(f"Запись {'найдена' if record else 'не найдена'} по фильтрам: {filter_dict}")
            return record
        except SQLAlchemyError as e:
            logger.error(f"Ошибка при поиске записи по фильтрам {filter_dict}: {e}")
            raise

    async def find_all(self, filters: BaseModel | None = None) -> List[T]:
        """Все записи с подгрузкой связей"""
        filter_dict = filters.model_dump(exclude_unset=True) if filters else {}
        logger.info(f"Поиск всех записей {self.model.__name__} по фильтрам: {filter_dict}")
        try:
            from sqlalchemy.orm import joinedload
            query = select(self.model).options(joinedload("*")).filter_by(**filter_dict)
            result = await self._session.execute(query)
            records = result.scalars().all()
            logger.info(f"Найдено {len(records)} записей")
            return records
        except SQLAlchemyError as e:
            logger.error(f"Ошибка при поиске всех записей по фильтрам {filter_dict}: {e}")
            raise

    async def add(self, values: BaseModel) -> T:
        """Создание записи"""
        values_dict = values.model_dump(exclude_unset=True)
        logger.info(f"Добавление записи {self.model.__name__}: {values_dict}")
        try:
            new_instance = self.model(**values_dict)
            self._session.add(new_instance)
            await self._session.flush()
            logger.info(f"Запись {self.model.__name__} ID={new_instance.id} создана")
            return new_instance
        except SQLAlchemyError as e:
            logger.error(f"Ошибка при добавлении записи: {e}")
            raise

    async def add_many(self, instances: List[BaseModel]) -> List[T]:
        """Массовое создание"""
        values_list = [item.model_dump(exclude_unset=True) for item in instances]
        logger.info(f"Добавление {len(values_list)} записей {self.model.__name__}")
        try:
            new_instances = [self.model(**values) for values in values_list]
            self._session.add_all(new_instances)
            await self._session.flush()
            logger.info(f"Создано {len(new_instances)} записей")
            return new_instances
        except SQLAlchemyError as e:
            logger.error(f"Ошибка при массовом добавлении: {e}")
            raise

    async def update(self, filters: BaseModel, values: BaseModel) -> int:
        """Обновление по фильтру"""
        filter_dict = filters.model_dump(exclude_unset=True)
        values_dict = values.model_dump(exclude_unset=True)
        logger.info(f"Обновление {self.model.__name__} по {filter_dict}: {values_dict}")
        try:
            query = (
                sqlalchemy_update(self.model)
                .where(*[getattr(self.model, k) == v for k, v in filter_dict.items()])
                .values(**values_dict)
                .execution_options(synchronize_session="fetch")
            )
            result = await self._session.execute(query)
            await self._session.flush()
            logger.info(f"Обновлено {result.rowcount} записей")
            return result.rowcount
        except SQLAlchemyError as e:
            logger.error(f"Ошибка при обновлении: {e}")
            raise

    async def delete(self, filters: BaseModel) -> int:
        """Удаление по фильтру"""
        filter_dict = filters.model_dump(exclude_unset=True)
        if not filter_dict:
            raise ValueError("Нужен хотя бы один фильтр для удаления")
        logger.info(f"Удаление {self.model.__name__} по {filter_dict}")
        try:
            query = sqlalchemy_delete(self.model).filter_by(**filter_dict)
            result = await self._session.execute(query)
            await self._session.flush()
            logger.info(f"Удалено {result.rowcount} записей")
            return result.rowcount
        except SQLAlchemyError as e:
            logger.error(f"Ошибка при удалении: {e}")
            raise

    async def count(self, filters: BaseModel | None = None) -> int:
        """Подсчет записей"""
        filter_dict = filters.model_dump(exclude_unset=True) if filters else {}
        try:
            query = select(func.count()).select_from(self.model).filter_by(**filter_dict)
            result = await self._session.execute(query)
            count = result.scalar()
            logger.info(f"Всего записей {self.model.__name__}: {count}")
            return count
        except SQLAlchemyError as e:
            logger.error(f"Ошибка при подсчете: {e}")
            raise
