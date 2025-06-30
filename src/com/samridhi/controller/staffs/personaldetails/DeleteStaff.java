package com.samridhi.controller.staffs.personaldetails;

import java.io.IOException;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.apache.log4j.Logger;

import com.samridhi.bean.staffs.StaffBean;

import com.samridhi.service.staffs.StaffsDetailsService;

@WebServlet("/DeleteStaff")
public class DeleteStaff extends HttpServlet {
	private static final long serialVersionUID = 1L;
	final static Logger log = Logger.getLogger(DeleteStaff.class); 
  
	 private StaffsDetailsService staffDetailsService = new StaffsDetailsService();

	    public DeleteStaff() {
	        super();
	    }

	    // doGet method (optional, depending on your needs for GET requests)
	    @Override
	    protected void doGet(HttpServletRequest request, HttpServletResponse response) {
	        try {
	            response.sendError(HttpServletResponse.SC_METHOD_NOT_ALLOWED, "GET method is not supported for this URL.");
	        } catch (IOException e) {
	            log.error("Error sending method not allowed response in doGet: " + e.getMessage(), e);
	        }
	    }
	
	
	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		
		
		log.info("Handling POST request for /DeleteStaff");

        String jspPath = "/WEB-INF/portal/staffbasicdetails.jsp"; // Default redirect page
        boolean overallDeletionSuccess = false; 
          //  deleteStaffDetails
        try {
            // Get the array of selected IDs (e.g., from checkboxes)
            String[] selectedIds = request.getParameterValues("values");

            // Basic validation: Check if any IDs were selected
            if (selectedIds == null || selectedIds.length == 0) {
                log.warn("Controller: No staff name are selected for deletion.");
                request.getSession().setAttribute("delmessage","No staff name are selected for deletion"); // Custom message for no selection
                request.getRequestDispatcher(jspPath).forward(request, response);
                return;
            }

            // Join the array of IDs into a single comma-separated string
            // This is what your service method expects in BaseClassBean.stcatid
            String idsToProcess = String.join(",", selectedIds);
            log.debug("Controller: IDs received for deletion: " + idsToProcess);

            // Prepare the bean for the service call
            StaffBean inputBean = new StaffBean();
            inputBean.setStaffid(idsToProcess);

            // Call the service layer method, which now returns a boolean
            overallDeletionSuccess = staffDetailsService.deleteStaffDetails(inputBean);

            // Determine redirect URL based on the service result
            if (overallDeletionSuccess) {
                log.info("Controller: staff deleted successfully. IDs: " + idsToProcess);
                request.getSession().setAttribute("delmessage","staff deleted successfully"); // Indicate success
            } else {
                log.warn("Controller: Some or all staff failed to delete. IDs: " + idsToProcess);
                request.getSession().setAttribute("delmessage","failure"); // Indicate failure
            }

        } catch (Exception e) { // Catch any unexpected runtime exceptions
            log.error("Controller: An unexpected error occurred during staff deletion: " + e.getMessage(), e);
            request.getSession().setAttribute("delmessage","An unexpected error occurred during staff deletion"); // Indicate a general error
        } finally {
            // Always perform the redirect here
            try {
            	request.getRequestDispatcher(jspPath).forward(request, response);
            } catch (IOException e) {
                log.fatal("FATAL ERROR: Failed to redirect after Class deletion: " + e.getMessage(), e);
            }
        }
	   	
		}
	}

