package com.samridhi.controller.general.village;

import java.io.IOException;
import java.sql.SQLException;

import javax.servlet.RequestDispatcher;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.samridhi.bean.general.village.VillageNameBean;
import com.samridhi.service.general.village.VillageNameService;

import org.apache.log4j.Logger;
@WebServlet("/AddVillageName")
public class AddVillageName extends HttpServlet {
	private static final long serialVersionUID = 1L;
	final static Logger log = Logger.getLogger(AddVillageName.class);
    
    public AddVillageName() {
        super();
     
    }

	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		 response.sendError(HttpServletResponse.SC_METHOD_NOT_ALLOWED, "GET method is not supported for this URL.");
	        log.warn("GET request attempted on AddVillageName servlet, which only supports POST.");
	    	
	}

	
	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException{
				

		VillageNameService cs=new VillageNameService();
			VillageNameBean sb=new VillageNameBean();
			
			 String jspPath = "/WEB-INF/portal/villagename.jsp"; // Path to your JSP for forwarding
		        RequestDispatcher dispatcher = request.getRequestDispatcher(jspPath);

			
			String villagename=request.getParameter("villagename");
			String description=request.getParameter("description");
			String areatype=request.getParameter("areatype");
			String status="active";
			/*System.out.println("Name: "+abbrevation+" shopname: "+description+"description: "+depcode+"status"+status);*/
			
			try {
				 if (villagename == null || villagename.isEmpty()) { // Use .trim() to handle whitespace
		                log.warn("Attempt to add village name or town with empty or null name.");
		                request.getSession().setAttribute("errorMessage", "village name cannot be empty.");
		                dispatcher.forward(request, response);
		                return; // Stop further processing
		            } else if (description == null || description.isEmpty()) {
		                log.warn("Attempt to add Village or town name description with empty or null name."); // Log message needs correction here: 'name' -> 'description'
		                request.getSession().setAttribute("errorMessage", "Village name or town description cannot be empty.");
		                dispatcher.forward(request, response);
		                return;
		            }
		            else if (areatype == null || areatype.isEmpty()) {
		                log.warn("Attempt to add Village name or town areatype with empty or null name."); // Log message needs correction here: 'name' -> 'description'
		                request.getSession().setAttribute("errorMessage", "Village name or town areatype cannot be empty.");
		                dispatcher.forward(request, response);
		                return;
		            }
			sb.setVillagename(villagename);
			sb.setAreatype(areatype);
			sb.setDescription(description);
			sb.setStatus(status);
						
			
			VillageNameBean createdBean =  cs.createNewVillageName(sb);
			if (createdBean != null && createdBean.getVillid() != null) {
                log.info("Successfully added Village or town name: " + villagename + " with ID: " + createdBean.getVillid());
                request.getSession().setAttribute("successMessage", villagename + " (ID: " + createdBean.getVillid() + ") added successfully!");
                // No redirect here because you are forwarding to a JSP for display
                dispatcher.forward(request, response);
            } else {
                // This block handles cases where service doesn't throw but fails (e.g., DB insertion failed silently)
                log.error("Failed to create Village or town name, service returned null or unpopulated bean for name: " + villagename);
                request.getSession().setAttribute("errorMessage", "Failed to add Village or town name or Village or town name "+villagename+" already exists Please try again.");
                dispatcher.forward(request, response);
            }

        } catch (IllegalArgumentException e) {
            // Catches validation errors or other specific business logic errors from the service layer
            log.warn("Validation error during Village or town name creation: " + e.getMessage(), e);
            request.getSession().setAttribute("errorMessage", e.getMessage());
            dispatcher.forward(request, response);
        } catch (SQLException e) { // Explicitly catch SQLException if your service might throw it
            log.error("Database error occurred while adding Village or town name '" + villagename + "': " + e.getMessage(), e);
            request.getSession().setAttribute("errorMessage", "A database error occurred. Please try again later or contact support.");
            dispatcher.forward(request, response);
        } catch (Exception e) { // Catch any other unexpected runtime exceptions
            log.error("An unexpected error occurred while adding Village or town name '" + villagename + "': " + e.getMessage(), e);
            request.getSession().setAttribute("errorMessage", "An unexpected error occurred. Please contact support.");
            dispatcher.forward(request, response);
        }
        }
}