package com.samridhi.controller.general.baseclasses;

import java.io.IOException;
// No need for SQLException import here as it's handled in lower layers


import javax.servlet.ServletException; // Still needed for class reference
import javax.servlet.annotation.WebServlet; // Needed for @WebServlet annotation
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.samridhi.bean.general.baseclasses.BaseClassBean;
import com.samridhi.service.general.baseclasses.BaseClassService;

import org.apache.log4j.Logger;

@WebServlet("/DeleteBaseClasses") // Add WebServlet annotation if not in web.xml
public class DeleteBaseClasses extends HttpServlet {
    private static final long serialVersionUID = 1L;
    final static Logger log = Logger.getLogger(DeleteBaseClasses.class);

    // Instantiate service layer once (good practice)
    private BaseClassService baseClassService = new BaseClassService();

    public DeleteBaseClasses() {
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

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) {
        log.info("Handling POST request for /DeleteStaffCategory");

        //String redirectUrl = "classesfile.jsp";
        String jspPath = "/WEB-INF/portal/classesfile.jsp"; // Default redirect page// Default redirect page
        boolean overallDeletionSuccess = false; // Flag to store the result from service

        try {
            // Get the array of selected IDs (e.g., from checkboxes)
            String[] selectedIds = request.getParameterValues("values");

            // Basic validation: Check if any IDs were selected
            if (selectedIds == null || selectedIds.length == 0) {
                log.warn("Controller: No Class name are selected for deletion.");
                request.getSession().setAttribute("delmessage","no_selection"); // Custom message for no selection
                request.getRequestDispatcher(jspPath).forward(request, response);
                return;
            }

            // Join the array of IDs into a single comma-separated string
            // This is what your service method expects in BaseClassBean.stcatid
            String idsToProcess = String.join(",", selectedIds);
            log.debug("Controller: IDs received for deletion: " + idsToProcess);

            // Prepare the bean for the service call
            BaseClassBean inputBean = new BaseClassBean();
            inputBean.setClaid(idsToProcess);

            // Call the service layer method, which now returns a boolean
            overallDeletionSuccess = baseClassService.deleteBaseClass(inputBean);

            // Determine redirect URL based on the service result
            if (overallDeletionSuccess) {
                log.info("Controller: Class deleted successfully. IDs: " + idsToProcess);
                request.getSession().setAttribute("delmessage","Class deleted successfully"); // Indicate success
            } else {
                log.warn("Controller: Some or all Class failed to delete. IDs: " + idsToProcess);
                request.getSession().setAttribute("delmessage","Class failed to delete"); // Indicate failure
            }

        } catch (Exception e) { // Catch any unexpected runtime exceptions
            log.error("Controller: An unexpected error occurred during Class deletion: " + e.getMessage(), e);
            request.getSession().setAttribute("delmessage","unexpected error occurred during Class deletion"); // Indicate a general error
        } finally {
            // Always perform the redirect here
            try {
            	request.getRequestDispatcher(jspPath).forward(request, response);
            } catch (IOException | ServletException e) {
                log.fatal("FATAL ERROR: Failed to redirect after Class deletion: " + e.getMessage(), e);
            }
        }
    }
}
