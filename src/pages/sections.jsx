import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ReminderModal from "../components/ReminderModal";

const Sections = () => {
  return (
	  <div className="sections-wrapper">
		  <ReminderModal/>
      <Header />
		  <main className="main">
			  <div className="container">
				  
			  </div>
		</main>
      <Footer />
    </div>
  );
};

export default Sections;
