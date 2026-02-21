import React from "react"
export default function About(props){
    let myStyle={
        color:props.mode==="dark"?"white":"#042743",
        backgroundColor:props.mode==="dark"?"#13466e":"white",
        // border:"2px solid white",
        // borderColor:props.mode==="dark"?"white":"black"
        
    }
 
        
    
    return(
            <div className="container" style={myStyle}>
              <h1 className="my-3">About Us</h1>
              <div className="accordion" id="accordionExample">
                <div className="accordion-item" b>
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseOne"
                      aria-expanded="true"
                      aria-controls="collapseOne"
                    >
                      Accordion Item #1
                    </button>
                  </h2>
                  <div
                    id="collapseOne"
                    className="accordion-collapse collapse show"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body" style={myStyle}>
                      <strong>This is the first item's accordion body.</strong> It is
                      shown by default, until the collapse plugin adds the appropriate
                      classes that we use to style each element. These classes control
                      the overall appearance, as well as the showing and hiding via CSS
                      transitions. Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores voluptate officia nihil dolor. Quidem ratione assumenda, et aperiam dicta itaque autem. Dolorem animi nesciunt, voluptatem delectus neque cum corporis inventore?
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseTwo"
                      aria-expanded="false"
                      aria-controls="collapseTwo"
                    >
                      Accordion Item #2
                    </button>
                  </h2>
                  <div
                    id="collapseTwo"
                    className="accordion-collapse collapse"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body" style={myStyle}>
                      <strong>This is the second item's accordion body.</strong> It is
                      hidden by default, until the collapse plugin adds the appropriate
                      classes that we use to style each element. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Recusandae aspernatur repudiandae, iure laborum, quae impedit maxime qui, distinctio ex ad sed? Debitis quae itaque ut corrupti ipsa facere cumque sapiente!
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseThree"
                      aria-expanded="false"
                      aria-controls="collapseThree"
                    >
                      Accordion Item #3
                    </button>
                  </h2>
                  <div
                    id="collapseThree"
                    className="accordion-collapse collapse"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body" style={myStyle}>
                      <strong>This is the third item's accordion body.</strong> It is
                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem eveniet fugiat quisquam voluptatum rerum in deserunt, saepe doloremque hic corrupti, laborum aliquid iure! Sed, fugit. Quidem voluptate porro eveniet odio.
                
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
}