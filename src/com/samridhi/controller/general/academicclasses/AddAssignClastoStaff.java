package com.samridhi.controller.general.academicclasses;

import java.io.IOException;
import java.sql.SQLException;

import javax.servlet.RequestDispatcher;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.samridhi.bean.general.baseclasses.BaseClassBean;
import com.samridhi.service.general.academicclasses.AcademicClassesService;

import org.apache.log4j.Logger;

@WebServlet("/AddAssignClastoStaff")
public class AddAssignClastoStaff extends HttpServlet {
	private static final long serialVersionUID = 1L;
	final static Logger log = Logger.getLogger(AddAssignClastoStaff.class);
    
	AcademicClassesService service = new AcademicClassesService();
	 BaseClassBean inputBean = new BaseClassBean();
    public AddAssignClastoStaff() {
        super();
     
    }

	protected void doGet(HttpServletRequest request, HttpServletResponse response) {
		try {
            response.sendError(HttpServletResponse.SC_METHOD_NOT_ALLOWED, "GET method is not supported for this URL.");
        } catch (IOException e) {
            log.error("Error sending method not allowed response: " + e.getMessage(), e);
            
        }
		}

	
	protected void doPost(HttpServletRequest request, HttpServletResponse response) {
			
		 
		log.info("Handling POST request for /AddBaseClasses");

        String baseClassId = request.getParameter("baseclassid");
        String staffId=request.getParameter("staffid");
        String jspPath = "/WEB-INF/portal/assignstaffintoclass.jsp"; // Default redirect page
        RequestDispatcher dispatcher = request.getRequestDispatcher(jspPath);
        try {
            // 1. Validate input (basic validation here)
            if (baseClassId == null || baseClassId.isEmpty()) {
                log.warn("Attempt to assign staff into class with empty or null name.");
                request.getSession().setAttribute("errorMessage", "Class name cannot be empty.");
                dispatcher.forward(request, response);
                return; // Stop further processing
            }
            else if(staffId == null || staffId.isEmpty())
            {
            	 log.warn("Attempt to assign staff into class staffid is empty or null name.");
            	 request.getSession().setAttribute("errorMessage", "Staff name cannot be empty.");
            	 dispatcher.forward(request, response);
                 return;
            }

            // 2. Prepare the bean
           
            inputBean.setClaid(baseClassId);
            inputBean.setStaffid(staffId);
            // 3. Call the service layer to create the base class
            BaseClassBean createdBean = service.assignStaffintoClasses(inputBean);

            // 4. Handle success
            // This check assumes service.createNewBaseClass returns a populated bean on success
            // and throws an exception on failure.
            if (createdBean != null && createdBean.getClaid() != null ) {
                log.info("Successfully assigned staff to BaseClass:  with ID: " + createdBean.getClaid());
                request.getSession().setAttribute("successMessage", baseClassId + " Successfully assigned staff (ID: " + createdBean.getClaid() + ") added successfully!");
            } else {
                // This else block should ideally only be hit if the service layer has a silent failure
                // (i.e., it didn't throw an exception but also didn't return a fully populated bean).
                log.error("Failed to create BaseClass, service returned null or unpopulated bean for name: " + baseClassId);
                request.getSession().setAttribute("errorMessage", "Failed to add base class . Please try again.");
            }

        } catch (IllegalArgumentException e) {
            // Handle validation errors from the service layer (e.g., name too long, duplicate name)
            log.warn("Validation error during base class creation: " + e.getMessage(), e);
            request.getSession().setAttribute("errorMessage",  e.getMessage()); // Display the validation message to the user
        } catch (SQLException e) {
            // Handle database-related errors (if service layer directly throws SQLException)
            log.error("Database error while assigning base class to staff'" + baseClassId + "': " + e.getMessage(), e);
            if (e.getMessage() != null && e.getMessage().contains("Duplicate entry")) { // Specific check for MySQL duplicate
            	request.getSession().setAttribute("errorMessage", "Already assigned  already exists.");
            } else {
            	request.getSession().setAttribute("errorMessage", "A database error occurred while assigning staff to class'" + baseClassId + "'.");
            }
        } catch (Exception e) {
            // Catch any other unexpected exceptions (e.g., NullPointer, other runtime errors)
            log.error("An unexpected error occurred while assigning staff into class '" + baseClassId + "': " + e.getMessage(), e);
            request.getSession().setAttribute("errorMessage", "An unexpected error occurred. Please contact support.");
        } finally {
            // Perform the redirect here, outside the main try-catch for the service call
            try {
            	dispatcher.forward(request, response); // Always redirect
            } catch (IOException | ServletException e) {
                log.fatal("FATAL ERROR: Failed to redirect user after processing request: " + e.getMessage(), e);
                // At this point, the response stream might already be committed or closed.
                // There's little more you can do than log and hope for the best.
            }
        }
    }
}