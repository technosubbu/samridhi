package com.samridhi.controller.general.village;

import java.io.IOException;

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
		}

	
	protected void doPost(HttpServletRequest request, HttpServletResponse response) {
				

		VillageNameService cs=new VillageNameService();
			VillageNameBean sb=new VillageNameBean();
			
			String villagename=request.getParameter("villagename");
			String description=request.getParameter("description");
			//String status=request.getParameter("depstatus");
			String status="active";
			/*System.out.println("Name: "+abbrevation+" shopname: "+description+"description: "+depcode+"status"+status);*/
						
			sb.setVillagename(villagename);
			sb.setDescription(description);
			sb.setStatus(status);
						
			
			VillageNameBean bbean = null;
								try {
									bbean = cs.createNewVillageName(sb);
								} catch (Exception e) {
									log.info(e);
									log.error(e.getMessage());
									e.getMessage();
								}
								if(bbean!=null)
								{
								/*System.out.println(bbean+": if statement");*/
								try {
									response.sendRedirect("villagename.jsp?message="+villagename);
								} catch (IOException e) {
									log.info(e);
									log.error(e.getMessage());
									e.printStackTrace();
								}
								}
								else
								{
									/*System.out.println(bbean+": if statement");*/
								try {
									response.sendRedirect("villagename.jsp?error="+villagename);
								} catch (IOException e) {
									log.info(e);
									log.error(e.getMessage());
									e.printStackTrace();
								}
									}
	}
		 }