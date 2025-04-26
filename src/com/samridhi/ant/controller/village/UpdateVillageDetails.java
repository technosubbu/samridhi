package com.samridhi.ant.controller.village;

import java.io.IOException;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;


import com.samridhi.ant.bean.village.VillageBean;
import com.samridhi.ant.service.village.VillageService;

@WebServlet("/UpdateVillageDetails")
public class UpdateVillageDetails extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
   
    public UpdateVillageDetails() {
        super();
      
    }

	
	protected void doPost(HttpServletRequest request, HttpServletResponse response)  {
		
		
		String a=request.getParameter("gdepid");
		String b=request.getParameter("abbrevation");
		
		String d=request.getParameter("description");
		String e=request.getParameter("depstatus");
					
		VillageBean bb=new VillageBean();
		bb.setVillid(a);
		bb.setVillagename(b);
		bb.setDescription(d);
		bb.setStatus(e);
			
		VillageService bs=new VillageService();
		VillageBean bbean=bs.UpdateVillageDetails(bb);
	
		 if(bbean.getVillid()!=null)
		   {
			  try {
				response.sendRedirect("village.jsp?updatemess="+b);
			} catch (IOException e1) {
				// TODO Auto-generated catch block
				e1.printStackTrace();
			}
				return;
			  
		   }
			
	}

}
