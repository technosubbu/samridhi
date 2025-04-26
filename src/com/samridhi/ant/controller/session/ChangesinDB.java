package com.samridhi.ant.controller.session;

import java.io.IOException;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.samridhi.ant.bean.village.VillageBean;

import com.samridhi.ant.service.village.VillageService;

@WebServlet("/ChangesinDB")
public class ChangesinDB extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
    
    public ChangesinDB() {
        super();
     
    }

	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		}

	
	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		
			

		VillageService cs=new VillageService();
		VillageBean sb=new VillageBean();
			
			
			String description=request.getParameter("description");
			
			
		
						
			
			sb.setDescription(description);
		
						
			
			VillageBean bbean = null;
								try {
									bbean = cs.updateQueryforTable(sb);
								} catch (Exception e) {
									
									e.getMessage();
								}
								if(bbean!=null)
								{
								/*System.out.println(bbean+": if statement");*/
								response.sendRedirect("changeinadminpage.jsp?message="+description);
								}
								else
								{
									/*System.out.println(bbean+": if statement");*/
								response.sendRedirect("changeinadminpage.jsp?error="+description);
									}
	}
		 }

		

				
		


