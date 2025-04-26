package com.samridhi.ant.controller.village;

import java.io.IOException;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.samridhi.ant.bean.village.VillageBean;
import com.samridhi.ant.service.village.VillageService;



@WebServlet("/DeleteVillage")
public class DeleteVillage extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
  protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		
		
		String[] a=	request.getParameterValues("values");
		/*System.out.println(a);*/
		VillageService cs=new VillageService();
		String value="";
		
		VillageBean sb=null;
		VillageBean sbean=new VillageBean();
		
		for(String aa:a)
		{
			/*System.out.println(aa+" :value get from for loop");*/
			sb=new VillageBean();
			value=aa;
			sb.setVillid(value);
			 sbean= cs.deleteVillage(sb);
			 
			}
		
	   if(!(sbean.getVillid()==null))
	   {
		   /*System.out.println(sbean.getVillid()+": from dao");*/
		   response.sendRedirect("village.jsp?delmessage="+1);
		   return;
	   }
	   
		
		}
	}

