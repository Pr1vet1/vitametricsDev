import { createContext, useContext, useReducer, useEffect } from 'react';

const NotesContext = createContext();

const notesReducer = (state, action) => {
  switch (action.type) {
    case 'SET_NOTES':
      return { ...state, notes: action.payload };
    case 'ADD_NOTE':
      return { ...state, notes: [action.payload, ...state.notes] };
    case 'UPDATE_NOTE':
      return { 
        ...state, 
        notes: state.notes.map(note => 
          note.id === action.payload.id ? action.payload : note
        )
      };
    case 'DELETE_NOTE':
      return { ...state, notes: state.notes.filter(note => note.id !== action.payload) };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'SET_CURRENT_NOTE_ID':
      return { ...state, currentNoteId: action.payload };
    default:
      return state;
  }
};

export const NotesProvider = ({ children }) => {
  const [state, dispatch] = useReducer(notesReducer, { 
    notes: [], 
    currentNoteId: null,
    loading: false,
    error: null
  });
  
  const token = localStorage.getItem('token');
  const currentNote = state.notes.find(note => note.id === state.currentNoteId);

  const apiRequest = async (url, options = {}) => {
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
        ...options.headers
      },
      ...options
    };

    try {
      console.log('📤 API запрос:', `http://localhost:8000${url}`, config);
      const response = await fetch(`http://localhost:8000${url}`, config);
      
      if (!response.ok) {
        let errorMessage = `Ошибка ${response.status}`;
        try {
          const errorData = await response.json();
          console.error('❌ API Ошибка:', errorData);
          
          if (response.status === 422 && Array.isArray(errorData.detail)) {
            errorMessage = errorData.detail.map(err => 
              `${err.loc?.join('.')}: ${err.msg}`
            ).join('; ');
          } else if (errorData.detail) {
            errorMessage = errorData.detail;
          } else if (errorData.message) {
            errorMessage = errorData.message;
          }
        } catch (parseError) {
          console.error('❌ Не удалось распарсить ошибку:', parseError);
        }
        
        dispatch({ type: 'SET_ERROR', payload: errorMessage });
        throw new Error(errorMessage);
      }
      
      dispatch({ type: 'SET_ERROR', payload: null });
      return await response.json();
    } catch (error) {
      console.error('💥 API Request Error:', error);
      dispatch({ type: 'SET_ERROR', payload: error.message });
      throw error;
    }
  };

  // ✅ CREATE NOTE
  const createNote = async (noteData = {}) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'SET_ERROR', payload: null });
    
    try {
      const defaultNoteData = {
        title: noteData.title?.trim() || 'Новая заметка',
        content: noteData.content?.trim() || 'Начните писать...'
      };

      console.log('📝 Создание заметки:', defaultNoteData);

      const newNote = await apiRequest('/notes/', {
        method: 'POST',
        body: JSON.stringify(defaultNoteData)
      });

      dispatch({ type: 'ADD_NOTE', payload: newNote });
      dispatch({ type: 'SET_CURRENT_NOTE_ID', payload: newNote.id });
      
      console.log('✅ Заметка создана:', newNote);
      return newNote;
    } catch (error) {
      console.error('❌ Ошибка создания заметки:', error.message);
      throw error;
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // ✅ UPDATE NOTE
  const updateNote = async (noteId, noteData) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'SET_ERROR', payload: null });
    
    try {
      const updateData = {
        title: noteData.title?.trim() || '',
        content: noteData.content?.trim() || ''
      };

      console.log('📝 Обновление заметки:', noteId, updateData);

      const updatedNote = await apiRequest(`/notes/${noteId}`, {
        method: 'PUT',
        body: JSON.stringify(updateData)
      });

      dispatch({ type: 'UPDATE_NOTE', payload: updatedNote });
      
      console.log('✅ Заметка обновлена:', updatedNote);
      return updatedNote;
    } catch (error) {
      console.error('❌ Ошибка обновления заметки:', error.message);
      throw error;
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // ✅ FETCH NOTES
  const fetchNotes = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      const notes = await apiRequest('/notes/');
      dispatch({ type: 'SET_NOTES', payload: notes });
      console.log('📋 Заметки загружены:', notes.length);
    } catch (error) {
      console.error('❌ Ошибка загрузки заметок:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // ✅ DELETE NOTE
  const deleteNote = async (noteId) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      await apiRequest(`/notes/${noteId}`, { method: 'DELETE' });
      dispatch({ type: 'DELETE_NOTE', payload: noteId });
      console.log('🗑️ Заметка удалена:', noteId);
      
      // Если удаляем текущую заметку - сбрасываем
      if (state.currentNoteId === noteId) {
        dispatch({ type: 'SET_CURRENT_NOTE_ID', payload: null });
      }
    } catch (error) {
      console.error('❌ Ошибка удаления заметки:', error);
      throw error;
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const setCurrentNoteId = (noteId) => {
    dispatch({ type: 'SET_CURRENT_NOTE_ID', payload: noteId });
  };

  // ✅ Загрузка заметок при наличии токена
  useEffect(() => {
    if (token) {
      fetchNotes();
    }
  }, [token]);

  return (
    <NotesContext.Provider value={{ 
      notes: state.notes, 
      currentNote,
      currentNoteId: state.currentNoteId,
      loading: state.loading,
      error: state.error,
      createNote, 
      updateNote,
      deleteNote,
      setCurrentNoteId,
      fetchNotes
    }}>
      {children}
    </NotesContext.Provider>
  );
};

export const useNotes = () => {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error('useNotes must be used within NotesProvider');
  }
  return context;
};

export default NotesContext;
