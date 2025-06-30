package com.samridhi.controller.general.baseclasses;

import java.io.IOException;
import java.sql.SQLException;

import javax.servlet.RequestDispatcher;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.samridhi.bean.general.baseclasses.BaseClassBean;
import com.samridhi.service.general.baseclasses.BaseClassService;

import org.apache.log4j.Logger;

@WebServlet("/AddBaseClasses")
public class AddBaseClasses extends HttpServlet {
	private static final long serialVersionUID = 1L;
	final static Logger log = Logger.getLogger(AddBaseClasses.class);
	private static final String JSP_PATH = "/WEB-INF/portal/classesfile.jsp"; // Adjust to your actual JSP
	BaseClassService service = new BaseClassService();
	BaseClassBean inputBean = new BaseClassBean();
    public AddBaseClasses() {
        super();
     
    }

	protected void doGet(HttpServletRequest request, HttpServletResponse response) {
		try {
            response.sendError(HttpServletResponse.SC_METHOD_NOT_ALLOWED, "GET method is not supported for this URL.");
        } catch (IOException e) {
            log.error("Error sending method not allowed response: " + e.getMessage(), e);
            // Can't do much more here if sending the error response itself fails.
        }}

	
	protected void doPost(HttpServletRequest request, HttpServletResponse response) {
				

		log.info("Handling POST request for /AddBaseClasses");

        String baseClassName = request.getParameter("baseclassname");
        RequestDispatcher dispatcher = request.getRequestDispatcher(JSP_PATH);
        //String redirectUrl = "classesfile.jsp"; // Default redirect page
      
        try {
            // 1. Validate input (basic validation here)
            if (baseClassName == null || baseClassName.isEmpty()) {
                log.warn("Attempt to add base class with empty or null name.");
                request.getSession().setAttribute("errorMessage", "Base class name cannot be empty.");
                dispatcher.forward(request, response); return;
            }

            // 2. Prepare the bean
            
            inputBean.setBaseclassname(baseClassName);

            // 3. Call the service layer to create the base class
            BaseClassBean createdBean = service.createNewBaseClass(inputBean);

            // 4. Handle success
            // This check assumes service.createNewBaseClass returns a populated bean on success
            // and throws an exception on failure.
            if (createdBean != null && createdBean.getClaid() != null ) {
                log.info("Successfully created BaseClass: " + createdBean.getBaseclassname() + " with ID: " + createdBean.getClaid());
                request.getSession().setAttribute("successMessage",baseClassName + " (ID: " + createdBean.getClaid() + ") added successfully!");
            } else {
                // This else block should ideally only be hit if the service layer has a silent failure
                // (i.e., it didn't throw an exception but also didn't return a fully populated bean).
                log.error("Failed to create BaseClass, service returned null or unpopulated bean for name: " + baseClassName);
                request.getSession().setAttribute("errorMessage", "Failed to add base class '" + baseClassName + "' already exists or some error happened. Please try again.");
            }

        } catch (IllegalArgumentException e) {
            // Handle validation errors from the service layer (e.g., name too long, duplicate name)
            log.warn("Validation error during base class creation: " + e.getMessage(), e);
            request.getSession().setAttribute("errorMessage",  e.getMessage()); // Display the validation message to the user
        } catch (SQLException e) {
            // Handle database-related errors (if service layer directly throws SQLException)
            log.error("Database error while creating base class '" + baseClassName + "': " + e.getMessage(), e);
            if (e.getMessage() != null && e.getMessage().contains("Duplicate entry")) { // Specific check for MySQL duplicate
            	request.getSession().setAttribute("errorMessage", "Base class '" + baseClassName + "' already exists.");
            } else {
            	request.getSession().setAttribute("errorMessage", "A database error occurred while creating base class '" + baseClassName + "'.");
            }
        } catch (Exception e) {
            // Catch any other unexpected exceptions (e.g., NullPointer, other runtime errors)
            log.error("An unexpected error occurred while creating base class '" + baseClassName + "': " + e.getMessage(), e);
            request.getSession().setAttribute("errorMessage", "An unexpected error occurred. Please contact support.");
        } finally {
            // Perform the redirect here, outside the main try-catch for the service call
            try {
            	dispatcher.forward(request, response); return;
            } catch (IOException | ServletException e) {
                log.fatal("FATAL ERROR: Failed to redirect user after processing request: " + e.getMessage(), e);
                // At this point, the response stream might already be committed or closed.
                // There's little more you can do than log and hope for the best.
            }
        }
    }
}