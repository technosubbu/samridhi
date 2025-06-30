package com.samridhi.controller.staffs.personaldetails;

import java.io.IOException;

import javax.servlet.RequestDispatcher;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.apache.log4j.Logger;

import com.samridhi.bean.staffs.StaffBean;
import com.samridhi.exception.DuplicateEntryException;
import com.samridhi.exception.GetDataNotFoundException;
import com.samridhi.exception.ServiceException;
import com.samridhi.service.staffs.StaffsDetailsService;

@WebServlet("/UpdateStaffBankDetails")
public class UpdateStaffBankDetails extends HttpServlet {
	private static final long serialVersionUID = 1L;
	private final static Logger log = Logger.getLogger(UpdateStaffBankDetails.class);   
    
    public UpdateStaffBankDetails() {
        super();
        
    }

	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
	
	}

	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		StaffsDetailsService sds=new StaffsDetailsService();
		StaffBean fd=new StaffBean();
				
		//String targetPage = "staffbankdetails.jsp";
		String targetPage = "/WEB-INF/portal/staffbankdetails.jsp";
		RequestDispatcher dispatcher = request.getRequestDispatcher(targetPage);
		
		try{
		String staffid=request.getParameter("hiempidval");
		String accholdname=request.getParameter("accholdname");
		String bankname=request.getParameter("bankname");
		String accno=request.getParameter("accno");
		String ifsc=request.getParameter("ifsc");
					
		 fd.setStaffid(staffid);
	
		 fd.setAccholdername(accholdname);
		 fd.setBankname(bankname);
		 fd.setAccountno(accno);
		 fd.setIfsccode(ifsc);
		
		
		 
		 boolean updateSuccess = sds.updateStaffBankDetails(fd);
			
			
			if (updateSuccess) {
             log.info("Controller: Staff details for staffid '" + fd.getStaffid() + "' updated successfully.");
             request.getSession().setAttribute("successMessage", "Staff details for " + fd.getStaffid() + " (ID: " + fd.getStaffid() + ") updated successfully!");
         } else {
             log.warn("Controller: Staff details for staffid '" + fd.getStaffid() + "' could not be updated due to an unknown reason (service returned false).");
             request.getSession().setAttribute("errorMessage", "Failed to update staff details for " + fd.getStaffid() + ". Please try again.");
         }

			dispatcher.forward(request, response); // Always redirect to avoid double submission
		}catch (GetDataNotFoundException e) {
            // Specific handling for staff not found (business error)
            log.warn("Controller: " + e.getMessage());
            request.getSession().setAttribute("errorMessage", e.getMessage());
            dispatcher.forward(request, response);
        } catch (DuplicateEntryException e) {
            // Specific handling for duplicate entry (business error)
            log.warn("Controller: " + e.getMessage());
            request.getSession().setAttribute("errorMessage", e.getMessage());
            dispatcher.forward(request, response);
        } catch (ServiceException e) {
            // Generic handling for other service-level errors (e.g., database issues, unexpected business logic fails)
            log.error("Controller: Service error during staff update for staffid: " + fd.getStaffid(), e);
            request.getSession().setAttribute("errorMessage", "An internal error occurred: " + e.getMessage());
            dispatcher.forward(request, response);
        } catch (Exception e) {
            // Catch any unexpected general exceptions (e.g., NullPointer, parameter parsing issues)
            log.error("Controller: An unexpected error occurred while processing staff update for staffid: " + fd.getStaffid(), e);
            request.getSession().setAttribute("errorMessage", "An unexpected system error occurred. Please contact support.");
            dispatcher.forward(request, response);
        }
    }
			


	}
