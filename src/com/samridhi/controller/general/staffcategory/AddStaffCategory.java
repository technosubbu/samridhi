package com.samridhi.controller.general.staffcategory;

import java.io.IOException;


import java.sql.SQLException;

import javax.servlet.RequestDispatcher;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.samridhi.bean.general.staffcategory.StaffCategoryBean;
import com.samridhi.service.general.staffcategory.StaffCategoryService;

import org.apache.log4j.Logger;

@WebServlet("/AddStaffCategory")
public class AddStaffCategory extends HttpServlet {
	private static final long serialVersionUID = 1L;
	final static Logger log = Logger.getLogger(AddStaffCategory.class);
    
    public AddStaffCategory() {
        super();
     
    }

    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        response.sendError(HttpServletResponse.SC_METHOD_NOT_ALLOWED, "GET method is not supported for this URL.");
        log.warn("GET request attempted on AddStaffCategory servlet, which only supports POST.");
    }

    @Override
	protected void doPost(HttpServletRequest request, HttpServletResponse response)throws ServletException, IOException {
				

			StaffCategoryService cs=new StaffCategoryService();
			StaffCategoryBean sb=new StaffCategoryBean();
			String jspPath = "/WEB-INF/portal/staffcategory.jsp"; // Path to your JSP for forwarding
		    RequestDispatcher dispatcher = request.getRequestDispatcher(jspPath);

			String staffcategory=request.getParameter("staffcategory");
			String description=request.getParameter("description");
			String status="active";
			
			try {
	            // --- Server-side Validation ---
	            if (staffcategory == null || staffcategory.isEmpty()) { // Use .trim() to handle whitespace
	                log.warn("Attempt to add staff category with empty or null name.");
	                request.getSession().setAttribute("errorMessage", "Staff Category cannot be empty.");
	                dispatcher.forward(request, response);
	                return; // Stop further processing
	            } else if (description == null || description.isEmpty()) {
	                log.warn("Attempt to add staff category description with empty or null name."); // Log message needs correction here: 'name' -> 'description'
	                request.getSession().setAttribute("errorMessage", "Staff Category description cannot be empty.");
	                dispatcher.forward(request, response);
	                return;
	            }
	            else if (status == null || status.isEmpty()) {
	                log.warn("Attempt to add staff category status with empty or null name."); // Log message needs correction here: 'name' -> 'description'
	                request.getSession().setAttribute("errorMessage", "Staff Category status cannot be empty.");
	                dispatcher.forward(request, response);
	                return;
	            }
						
			sb.setStaffcategory(staffcategory);
			sb.setDescription(description);
			sb.setStatus(status);
			
			
			StaffCategoryBean createdBean = cs.createNewStaffCategory(sb);

            // --- Process Service Response ---
            if (createdBean != null && createdBean.getStcatid() != null) {
                log.info("Successfully added Staff Category: " + staffcategory + " with ID: " + createdBean.getStcatid());
                request.getSession().setAttribute("successMessage", staffcategory + " (ID: " + createdBean.getStcatid() + ") added successfully!");
                // No redirect here because you are forwarding to a JSP for display
                dispatcher.forward(request, response);
            } else {
                // This block handles cases where service doesn't throw but fails (e.g., DB insertion failed silently)
                log.error("Failed to create Staff Category, service returned null or unpopulated bean for name: " + staffcategory);
                request.getSession().setAttribute("errorMessage", "Failed to add Staff Category or "+staffcategory+" already exists Please try again.");
                dispatcher.forward(request, response);
            }

        } catch (IllegalArgumentException e) {
            // Catches validation errors or other specific business logic errors from the service layer
            log.warn("Validation error during Staff Category creation: " + e.getMessage(), e);
            request.getSession().setAttribute("errorMessage", e.getMessage());
            dispatcher.forward(request, response);
        } catch (SQLException e) { // Explicitly catch SQLException if your service might throw it
            log.error("Database error occurred while adding Staff Category '" + staffcategory + "': " + e.getMessage(), e);
            request.getSession().setAttribute("errorMessage", "A database error occurred. Please try again later or contact support.");
            dispatcher.forward(request, response);
        }
			catch (Exception e) { // Catch any other unexpected runtime exceptions
            log.error("An unexpected error occurred while adding Staff Category '" + staffcategory + "': " + e.getMessage(), e);
            request.getSession().setAttribute("errorMessage", "An unexpected error occurred. Please contact support.");
            dispatcher.forward(request, response);
        }
        }
}