package com.samridhi.controller.general.baseclasses;

import java.io.IOException;

import javax.servlet.RequestDispatcher;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.apache.log4j.Logger;

import com.samridhi.bean.general.baseclasses.BaseClassBean;
import com.samridhi.service.general.baseclasses.BaseClassService;
import com.samridhi.exception.DuplicateEntryException;
import com.samridhi.exception.GetDataNotFoundException;
import com.samridhi.exception.ServiceException;
@WebServlet("/UpdateBaseClasses")
public class UpdateBaseClasses extends HttpServlet {
	private static final long serialVersionUID = 1L;
	
    private final static Logger log = Logger.getLogger(UpdateBaseClasses.class);
    
    
    public UpdateBaseClasses() {
        super();
        
    }

	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
	
	}

	protected void doPost(HttpServletRequest request, HttpServletResponse response)  {
		BaseClassService sds=new BaseClassService();
		BaseClassBean fd=new BaseClassBean();
		//String targetPage = "classesfile.jsp";
		String targetPage = "/WEB-INF/portal/classesfile.jsp";
		RequestDispatcher dispatcher = request.getRequestDispatcher(targetPage);
		try {
		String baseclassname=request.getParameter("baseclassname");
		String bclalid=request.getParameter("baclaid");
		//System.out.println(baseclassname+bclalid);
			
		 fd.setClaid(bclalid);
		 fd.setBaseclassname(baseclassname);
		
		 
			boolean updateSuccess = sds.updateBaseClassDetails(fd);
			
	
			if (updateSuccess) {
                log.info("Controller: class name details for class name '" + fd.getClaid() + "' updated successfully.");
                request.getSession().setAttribute("successMessage", "class name details for " + fd.getBaseclassname() + " (ID: " + fd.getClaid() + ") updated successfully!");
            } else {
                
                log.warn("Controller: class name details for staffid '" + fd.getClaid() + "' could not be updated due to an unknown reason (service returned false).");
                request.getSession().setAttribute("errorMessage", "Failed to update class name details for " + fd.getStaffname() + ". Please try again.");
            }

			dispatcher.forward(request, response); // Always redirect to avoid double submission

        }catch (GetDataNotFoundException e) {
            // Specific handling for staff not found (business error)
            log.warn("Controller: " + e.getMessage());
            request.getSession().setAttribute("errorMessage", e.getMessage());
            try {
            	dispatcher.forward(request, response); // Always redirect to avoid double submission
			} catch (IOException | ServletException e1) {
				// TODO Auto-generated catch block
				log.error(e1.getMessage());
			}
        } catch (DuplicateEntryException e) {
            // Specific handling for duplicate entry (business error)
            log.warn("Controller: " + e.getMessage());
            request.getSession().setAttribute("errorMessage", e.getMessage());
            try {
            	dispatcher.forward(request, response); // Always redirect to avoid double submission
			} catch (IOException | ServletException e1) {
				// TODO Auto-generated catch block
				log.error(e1.getMessage());
			}
        } catch (ServiceException e) {
            // Generic handling for other service-level errors (e.g., database issues, unexpected business logic fails)
            log.error("Controller: Service error during update class update: " + fd.getClaid(), e);
            request.getSession().setAttribute("errorMessage", "An internal error occurred: " + e.getMessage());
            try {
            	dispatcher.forward(request, response); // Always redirect to avoid double submission
			} catch (IOException | ServletException e1) {
				// TODO Auto-generated catch block
				log.error(e1.getMessage());
			}
        } catch (Exception e) {
            // Catch any unexpected general exceptions (e.g., NullPointer, parameter parsing issues)
            log.error("Controller: An unexpected error occurred while processing class name update: " + fd.getClaid(), e);
            request.getSession().setAttribute("errorMessage", "An unexpected system error occurred. Please contact support.");
            try {
            	dispatcher.forward(request, response); // Always redirect to avoid double submission
			} catch (IOException | ServletException e1) {
				// TODO Auto-generated catch block
				log.error(e1.getMessage());
			}
        }
    }
}