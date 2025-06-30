package com.samridhi.controller.staffs.personaldetails;

import java.io.IOException;
import java.sql.Date;

import javax.servlet.RequestDispatcher;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.apache.log4j.Logger;

import com.samridhi.bean.staffs.StaffBean;
import com.samridhi.service.staffs.StaffsDetailsService;
import com.samridhi.exception.DaoException;
import com.samridhi.exception.DuplicateEntryException;
import com.samridhi.exception.GetDataNotFoundException;
import com.samridhi.exception.ServiceException;
import com.samridhi.controller.general.dateutility.DateUtility;
@WebServlet("/UpdateStaffBasicDetails")
public class UpdateStaffBasicDetails extends HttpServlet {
	private static final long serialVersionUID = 1L;
	
    private final static Logger log = Logger.getLogger(UpdateStaffBasicDetails.class);
    String[] possibleInputFormats = {"dd/MM/yyyy", "yyyy-MM-dd", "yyyy/MM/dd"};
    
    public UpdateStaffBasicDetails() {
        super();
        
    }

	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
	
	}

	protected void doPost(HttpServletRequest request, HttpServletResponse response) {
		StaffsDetailsService sds=new StaffsDetailsService();
		StaffBean fd=new StaffBean();
		String targetPage = "/WEB-INF/portal/staffbasicdetails.jsp";
		RequestDispatcher dispatcher = request.getRequestDispatcher(targetPage);
		try {
		String empid=request.getParameter("hiddenid");
		String empname=request.getParameter("uempname");
		String dateofbirth=request.getParameter("udob");
		
		
		
		
		System.out.println(dateofbirth+" date of birth is ");
		String gender=request.getParameter("ugendervalue");
		String fathername=request.getParameter("ufathername");
		String mothername=request.getParameter("umothername");
		String maritsta=request.getParameter("umarit");
		String spousename=request.getParameter("uspouse");
		String blood=request.getParameter("ublood");
		String empmob=request.getParameter("umobno");
		String empmoba=request.getParameter("ualmobno");
		String commadd=request.getParameter("ucommadd");
		String permaadd=request.getParameter("upermaadd");
		String village=request.getParameter("villid");
		String dateofjoin=request.getParameter("udoj");
		System.out.println(dateofjoin+" date of join is ");
		String aatharno=request.getParameter("uaathar");
		String pan=request.getParameter("upan");
			
		
		
		 fd.setStaffid(empid);
	
		 fd.setStaffname(empname);
		 
		 String dateofBirth = dateofbirth;
         String dateofBirthformatted = DateUtility.formatDateString(dateofBirth, possibleInputFormats, "yyyy-MM-dd");

        
         fd.setDateofbirth(dateofBirthformatted); 
		 
		 
		 fd.setGender(gender);
		 fd.setFathername(fathername);
		 fd.setMothername(mothername);
		 fd.setMaritalstatus(maritsta);
		 fd.setSpousename(spousename);
		 fd.setBloodgroup(blood);
		 fd.setStaffcontactno(empmob);
		 fd.setStafsecondaryno(empmoba);
		 fd.setCorresaddress(commadd);
		 fd.setPermanentaddress(permaadd);
		 fd.setVillid(village);
		 
		 String dateofJoin = dateofjoin;
         String dateofjoinformatted = DateUtility.formatDateString(dateofJoin, possibleInputFormats, "yyyy-MM-dd");

        
         fd.setDateofjoin(dateofjoinformatted);
		 
		 //fd.setDateofjoin(dateofjoin);
		 fd.setAadhaarno(aatharno);
		 fd.setPan(pan);
		 
			boolean updateSuccess = sds.updateStaffBasicDetails(fd);
			
	
			if (updateSuccess) {
                log.info("Controller: Staff details for staffid '" + fd.getStaffid() + "' updated successfully.");
                request.getSession().setAttribute("successMessage", "Staff details for " + fd.getStaffname() + " (ID: " + fd.getStaffid() + ") updated successfully!");
            } else {
                // This 'else' block should ideally not be reached if service throws exceptions for failures.
                // It's a fallback for cases where service returns false but no exception is thrown (less ideal).
                log.warn("Controller: Staff details for staffid '" + fd.getStaffid() + "' could not be updated due to an unknown reason (service returned false).");
                request.getSession().setAttribute("errorMessage", "Failed to update staff details for " + fd.getStaffname() + ". Please try again.");
            }

			dispatcher.forward(request, response); // Always redirect to avoid double submission

        }catch (GetDataNotFoundException e) {
            // Specific handling for staff not found (business error)
            log.warn("Controller: " + e.getMessage());
            request.getSession().setAttribute("errorMessage", e.getMessage());
            try {
            	dispatcher.forward(request, response);
			} catch (IOException e1) {
				// TODO Auto-generated catch block
				log.error(e1.getMessage());
			} catch (ServletException e1) {
				// TODO Auto-generated catch block
				e1.printStackTrace();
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
			} catch (ServletException e1) {
				// TODO Auto-generated catch block
				e1.printStackTrace();
			}
        } catch (ServiceException e) {
            // Generic handling for other service-level errors (e.g., database issues, unexpected business logic fails)
            log.error("Controller: Service error during staff update for staffid: " + fd.getStaffid(), e);
            request.getSession().setAttribute("errorMessage", "An internal error occurred: " + e.getMessage());
            try {
            	dispatcher.forward(request, response);
			} catch (ServletException | IOException e1) {
				// TODO Auto-generated catch block
				log.error(e1.getMessage());
			}
        } catch (Exception e) {
            // Catch any unexpected general exceptions (e.g., NullPointer, parameter parsing issues)
            log.error("Controller: An unexpected error occurred while processing staff update for staffid: " + fd.getStaffid(), e);
            request.getSession().setAttribute("errorMessage", "An unexpected system error occurred. Please contact support.");
            try {
            	dispatcher.forward(request, response);
			} catch (IOException | ServletException e1) {
				// TODO Auto-generated catch block
				log.error(e1.getMessage());
			}
        }
    }
}