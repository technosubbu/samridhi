package com.samridhi.controller.general.village;

import java.io.IOException;

import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;


import com.samridhi.bean.general.village.VillageNameBean;
import com.samridhi.service.general.village.VillageNameService;
import org.apache.log4j.Logger;
public class UpdateVillageName extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
	final static Logger log = Logger.getLogger(UpdateVillageName.class);
    public UpdateVillageName() {
        super();
      
    }

	
	protected void doPost(HttpServletRequest request, HttpServletResponse response){
		
		
		String a=request.getParameter("villid");
		String b=request.getParameter("villagename");
		String d=request.getParameter("description");
		String e=request.getParameter("depstatus");
					
		VillageNameBean bb=new VillageNameBean();
		bb.setVillid(a);
		bb.setVillagename(b);
		bb.setDescription(d);
		bb.setStatus(e);
			
		VillageNameService bs=new VillageNameService();
		VillageNameBean bbean=bs.updateVillageName(bb);
	
		 if(bbean.getVillid()!=null)
		   {
			  try {
				response.sendRedirect("villagename.jsp?updatemess="+b);
			} catch (IOException e1) {
				log.info(e1);
				log.error(e1.getMessage());
				e1.printStackTrace();
			}
				return;
			  
		   }
			
	}

}
