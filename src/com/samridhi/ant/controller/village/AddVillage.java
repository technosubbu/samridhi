package com.samridhi.ant.controller.village;

import java.io.IOException;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.samridhi.ant.bean.village.VillageBean;

import com.samridhi.ant.service.village.VillageService;

@WebServlet("/AddVillage")
public class AddVillage extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
    
    public AddVillage() {
        super();
     
    }

	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		}

	
	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		
			

		VillageService cs=new VillageService();
		VillageBean sb=new VillageBean();
			
			String villagename=request.getParameter("villageg");
			String description=request.getParameter("description");
			String status=request.getParameter("depstatus");
			
			/*System.out.println("Name: "+villagename+description+"description: status"+status);*/
						
			sb.setVillagename(villagename);
			sb.setDescription(description);
			sb.setStatus(status);
						
			
			VillageBean bbean = null;
								try {
									bbean = cs.createNewDepartment(sb);
								} catch (Exception e) {
									
									e.getMessage();
								}
								if(bbean!=null)
								{
								/*System.out.println(bbean+": if statement");*/
								response.sendRedirect("village.jsp?message="+villagename);
								}
								else
								{
									/*System.out.println(bbean+": if statement");*/
								response.sendRedirect("village.jsp?error="+villagename);
									}
	}
		 }

		

				
		


