package com.samridhi.controller.general.village;

import java.io.IOException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.samridhi.bean.general.village.VillageNameBean;
import com.samridhi.service.general.village.VillageNameService;
import org.apache.log4j.Logger;

public class DeleteVillageName extends HttpServlet {
	private static final long serialVersionUID = 1L;
	final static Logger log = Logger.getLogger(DeleteVillageName.class);
	
  protected void doPost(HttpServletRequest request, HttpServletResponse response) {
		
		
		String[] a=	request.getParameterValues("values");
		System.out.println(a);
		VillageNameService cs=new VillageNameService();
		String value="";
		
		VillageNameBean sb=null;
		VillageNameBean sbean=new VillageNameBean();
		
		for(String aa:a)
		{
			/*System.out.println(aa+" :value get from for loop");*/
			sb=new VillageNameBean();
			value=aa;
			sb.setVillid(value);
			 sbean= cs.deleteVillageName(sb);
			 
			}
		
	   if(!(sbean.getVillid()==null))
	   {
		  /* System.out.println(sbean.getDepid()+": from dao");*/
		   try {
			response.sendRedirect("villagename.jsp?delmessage="+1);
		} catch (IOException e) {
			log.info(e);
			log.error(e.getMessage());
			e.printStackTrace();
		}
		   return;
	   }
	   	}
	}