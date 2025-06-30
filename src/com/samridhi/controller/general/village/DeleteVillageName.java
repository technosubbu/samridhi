package com.samridhi.controller.general.village;

import java.io.IOException;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.samridhi.bean.general.academicyear.AcademicyearBean;
import com.samridhi.bean.general.village.VillageNameBean;
import com.samridhi.service.general.academicyear.AcademicYearService;
import com.samridhi.service.general.village.VillageNameService;

import org.apache.log4j.Logger;
@WebServlet("/DeleteVillageName")
public class DeleteVillageName extends HttpServlet {
	private static final long serialVersionUID = 1L;
	final static Logger log = Logger.getLogger(DeleteVillageName.class);
	VillageNameService cs = new VillageNameService();

	    public DeleteVillageName() {
	        super();
	    }
	    @Override
	    protected void doGet(HttpServletRequest request, HttpServletResponse response) {
	        try {
	            response.sendError(HttpServletResponse.SC_METHOD_NOT_ALLOWED, "GET method is not supported for this URL.");
	        } catch (IOException e) {
	            log.error("Error sending method not allowed response in doGet: " + e.getMessage(), e);
	        }
	    }
  protected void doPost(HttpServletRequest request, HttpServletResponse response)throws ServletException, IOException {
		
	  log.info("Handling POST request for /DeleteVillageName");
      String jspPath = "/WEB-INF/portal/villagename.jsp"; // Path to your JSP for forwarding
      // RequestDispatcher dispatcher = request.getRequestDispatcher(jspPath); // No need to initialize here
      VillageNameBean inputBean = new VillageNameBean();
      boolean overallDeletionSuccess = false; // Flag to store the result from service

      try {
          // Get the array of selected IDs (e.g., from checkboxes)
          String[] selectedIds = request.getParameterValues("values");

          // Basic validation: Check if any IDs were selected
          if (selectedIds == null || selectedIds.length == 0) {
              log.warn("Controller: No village or town name are selected for deletion.");
              request.getSession().setAttribute("delmessage", "village or town name cannot be empty.");
              // Forward immediately and return
              request.getRequestDispatcher(jspPath).forward(request, response);
              return;
          }

          // Join the array of IDs into a single comma-separated string
          String idsToProcess = String.join(",", selectedIds);
          log.debug("Controller: IDs received for deletion: " + idsToProcess);

          // Prepare the bean for the service call
          inputBean.setVillid(idsToProcess);

          // Call the service layer method, which now returns a boolean
          overallDeletionSuccess = cs.deleteVillageName(inputBean);

          // Determine message based on the service result
          if (overallDeletionSuccess) {
              log.info("Controller: village or town name deleted successfully. IDs: " + idsToProcess);
              request.getSession().setAttribute("delmessage", "village or town name deleted successfully.");
          } else {
              log.warn("Controller: Some or all village or town names failed to delete. IDs: " + idsToProcess);
              request.getSession().setAttribute("delmessage", "village or town name deletion failed.");
          }

      } catch (Exception e) { // Catch any unexpected runtime exceptions
          log.error("Controller: An unexpected error occurred during village or town name deletion: " + e.getMessage(), e);
          request.getSession().setAttribute("delmessage", "village or town name unable to delete due to an error.");
      } finally {
          // Always perform the forward here, and only here
          // This ensures that regardless of success or failure, the page is displayed
          try {
              request.getRequestDispatcher(jspPath).forward(request, response);
          } catch (ServletException | IOException e) {
              // Log this as a critical error, as the user won't get a proper response
              log.fatal("FATAL ERROR: Failed to forward to JSP after village or town name processing: " + e.getMessage(), e);
          }
      }
  }
}