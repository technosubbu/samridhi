package com.samridhi.controller.general.academicyear;

import java.io.IOException;

import javax.servlet.RequestDispatcher;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.samridhi.bean.general.academicyear.AcademicyearBean;
import com.samridhi.exception.DuplicateEntryException;
import com.samridhi.exception.GetDataNotFoundException;
import com.samridhi.exception.ServiceException;
import com.samridhi.service.general.academicyear.AcademicYearService;

import org.apache.log4j.Logger;

@WebServlet("/UpdateAcademicYear")
public class UpdateAcademicYear extends HttpServlet {
    private static final long serialVersionUID = 1L;

    final static Logger log = Logger.getLogger(UpdateAcademicYear.class);

    public UpdateAcademicYear() {
        super();
    }

    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

    	AcademicYearService bs = new AcademicYearService();
    	AcademicyearBean bb = new AcademicyearBean();
    	String jspPath = "/WEB-INF/portal/academicyear.jsp";
    	RequestDispatcher dispatcher = request.getRequestDispatcher(jspPath);
    	try{
        String a = request.getParameter("gacadid");
        String b = request.getParameter("abbrevation");
        String d = request.getParameter("description");
        String e = request.getParameter("depstatus");

        bb.setAcadid(a);
        bb.setAcademicyear(b);
        bb.setDescription(d);
        bb.setStatus(e);

        boolean updateSuccess= bs.updateAcademicYear(bb);

        if (updateSuccess) {
            log.info("Controller: academic Year details for '" + bb.getAcadid() + "' updated successfully.");
            request.getSession().setAttribute("successMessage", "academic Year details for " + bb.getAcademicyear() + " (ID: " + bb.getAcadid() + ") updated successfully!");
        } else {
            
            log.warn("Controller: academic Year details for staffid '" + bb.getAcadid() + "' could not be updated due to an unknown reason (service returned false).");
            request.getSession().setAttribute("errorMessage", "Failed to update academic Year details for " + bb.getAcademicyear() + ". Please try again.");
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
                log.error("Controller: Service error during update class update: " + bb.getAcadid(), e);
                request.getSession().setAttribute("errorMessage", "An internal error occurred: " + e.getMessage());
                try {
                	dispatcher.forward(request, response);
    			} catch (IOException e1) {
    				// TODO Auto-generated catch block
    				log.error(e1.getMessage());
    			}
            } catch (Exception e) {
                // Catch any unexpected general exceptions (e.g., NullPointer, parameter parsing issues)
                log.error("Controller: An unexpected error occurred while processing class name update: " + bb.getAcadid(), e);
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