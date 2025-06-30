package com.samridhi.controller.staffs.personaldetails;

import java.io.IOException;
import java.io.PrintWriter;

import java.util.List;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.samridhi.bean.general.staffcategory.StaffCategoryBean;

import com.samridhi.service.general.staffcategory.StaffCategoryService;

import com.google.gson.Gson;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;
import org.apache.log4j.Logger;
@WebServlet("/GetStaffCIncr")
public class GetStaffCIncr extends HttpServlet {
	private static final long serialVersionUID = 1L;
	final static Logger log = Logger.getLogger(GetStaffCIncr.class);
    
    public GetStaffCIncr() {
        super();
          }
   @Override
	protected void doGet(HttpServletRequest request, HttpServletResponse response) 
	{
		doPost(request, response);
}
	
	
	protected void doPost(HttpServletRequest request, HttpServletResponse response)  {
		String staffcatid=request.getParameter("staffcatidg");
		try {
			PrintWriter out=response.getWriter();
		} catch (IOException e1) {
			log.info(e1);
			log.error(e1.getMessage());
			e1.printStackTrace();
		}
		StaffCategoryService css=new StaffCategoryService();
		List<StaffCategoryBean> ssab=css.getStaffCodeIncre(staffcatid);
		
			JSONArray allDataArray = new JSONArray();
			

			    //if List not empty
			    if (!(ssab.size() ==0)) {

			        //Loop index size()
			        for(int index = 0; index < ssab.size(); index++) {
			            JSONObject eachData = new JSONObject();
			            try {
			            	eachData.put("staffcodevalue", ssab.get(index).getStaffcode());
			                } catch (JSONException e) {
			                	log.info(e);
			                	log.error(e.getMessage());
			                e.printStackTrace();
			            }
			            allDataArray.put(eachData);
			            }
			        /*System.out.println(allDataArray+" Json array");*/
			    } else {
			        //Do something when sList is empty
			    }
			    //Finally, add the JSONArray to a JSONObject.
			    JSONObject root = new JSONObject();
			    try {
			        root.put("data", allDataArray);
			        /*System.out.println(root+" Json object");*/
			    } catch (JSONException e) {
			    	log.info(e);
			    	log.error(e.getMessage());
			        e.printStackTrace();
			    }
			    String jsonString = root.toString();
			    String newvalue=jsonString;
			   /* System.out.println(jsonString+" value");*/
			    
			    Gson gson = new Gson();
			    String jsonArray = gson.toJson(jsonString);
				response.setContentType("application/json");
				try {
					response.getWriter().write(jsonString);
				} catch (IOException e) {
					// TODO Auto-generated catch block
					log.info(e);
					log.error(e.getMessage());
					e.printStackTrace();
				}
	}
}
