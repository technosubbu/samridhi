package com.samridhi.ant.controller.session;

import java.io.IOException;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.samridhi.ant.bean.village.VillageBean;

import com.samridhi.ant.service.village.VillageService;

@WebServlet("/ChecktheProperValue")
public class ChecktheProperValue extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
    
    public ChecktheProperValue() {
        super();
     
    }

	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		}

	
	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		
			
	String valuepass=request.getParameter("valuepass");
						
			if(valuepass.equals("welcometotheworld"))
								{
								
								response.sendRedirect("adminpageofvalue.jsp");
								}
			else if(valuepass.equals("welcometothequery"))
			{
				response.sendRedirect("adminpageofchanges.jsp");	
			}
								else
								{
									
								
									}
	}
		 }