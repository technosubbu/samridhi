package com.samridhi.controller.general.village;

import java.io.IOException;



import javax.servlet.RequestDispatcher;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;






import com.samridhi.bean.general.village.VillageNameBean;
import com.samridhi.exception.DuplicateEntryException;
import com.samridhi.exception.GetDataNotFoundException;
import com.samridhi.exception.ServiceException;
import com.samridhi.service.general.village.VillageNameService;

import org.apache.log4j.Logger;

@WebServlet("/UpdateVillageName")
public class UpdateVillageName extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
	final static Logger log = Logger.getLogger(UpdateVillageName.class);
    public UpdateVillageName() {
        super();
      
    }

	
	protected void doPost(HttpServletRequest request, HttpServletResponse response)throws ServletException, IOException{
		
		VillageNameService bs=new VillageNameService();
		VillageNameBean bb=new VillageNameBean();
		String jspPath = "/WEB-INF/portal/villagename.jsp";
    	RequestDispatcher dispatcher = request.getRequestDispatcher(jspPath);
    	try{
		String a=request.getParameter("villid");
		String b=request.getParameter("villagename");
		String c=request.getParameter("areatype");
		String d=request.getParameter("description");
		String e=request.getParameter("depstatus");
					
		bb.setVillid(a);
		bb.setVillagename(b);
		bb.setAreatype(c);
		bb.setDescription(d);
		bb.setStatus(e);

        boolean updateSuccess= bs.updateVillageorTown(bb);

        if (updateSuccess) {
            log.info("Controller: village or town name details for '" + bb.getVillid() + "' updated successfully.");
            request.getSession().setAttribute("successMessage", "village or town name details for " + bb.getVillagename() + " (ID: " + bb.getVillid() + ") updated successfully!");
        } else {
            
            log.warn("Controller: village or town name details for staffid '" + bb.getVillid() + "' could not be updated due to an unknown reason (service returned false).");
            request.getSession().setAttribute("errorMessage", "Failed to update village or town name details for " + bb.getVillagename() + ". Please try again.");
        }
    
                
                
                // Always forward to the JSP, as there's no special partial content logic anymore
                dispatcher.forward(request, response);
                
                //response.sendRedirect(jspPath+"?updatemess=" + b);
               // log.info("Redirecting to: " + contextPath + "/academicyear.jsp?updatemess=" + b);
            } catch (GetDataNotFoundException e) {
                // Specific handling for staff not found (business error)
                log.warn("Controller: " + e.getMessage());
                request.getSession().setAttribute("errorMessage", e.getMessage());
                try {
                	dispatcher.forward(request, response);
    			} catch (IOException e1) {
    				// TODO Auto-generated catch block
    				log.error(e1.getMessage());
    			}
            } catch (DuplicateEntryException e) {
                // Specific handling for duplicate entry (business error)
                log.warn("Controller: " + e.getMessage());
                request.getSession().setAttribute("errorMessage", e.getMessage());
                try {
                	dispatcher.forward(request, response);
    			} catch (IOException e1) {
    				// TODO Auto-generated catch block
    				log.error(e1.getMessage());
    			}
            } catch (ServiceException e) {
                // Generic handling for other service-level errors (e.g., database issues, unexpected business logic fails)
                log.error("Controller: Service error during update class update: " + bb.getVillid(), e);
                request.getSession().setAttribute("errorMessage", "An internal error occurred: " + e.getMessage());
                try {
                	dispatcher.forward(request, response);
    			} catch (IOException e1) {
    				// TODO Auto-generated catch block
    				log.error(e1.getMessage());
    			}
            } catch (Exception e) {
                // Catch any unexpected general exceptions (e.g., NullPointer, parameter parsing issues)
                log.error("Controller: An unexpected error occurred while processing class name update: " + bb.getVillid(), e);
                request.getSession().setAttribute("errorMessage", "An unexpected system error occurred. Please contact support.");
                try {
                	dispatcher.forward(request, response);
    			} catch (IOException e1) {
    				// TODO Auto-generated catch block
    				log.error(e1.getMessage());
    			}
            }
        }
    }