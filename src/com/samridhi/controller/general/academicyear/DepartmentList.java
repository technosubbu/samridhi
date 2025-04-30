package com.logagar.controller.departments;

import java.io.IOException;
import java.io.PrintWriter;

import java.util.List;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.logagar.bean.departments.DepartmentsBean;

import com.logagar.service.departments.DepartmentService;
import com.google.gson.Gson;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;
import org.apache.log4j.Logger;
@WebServlet("/DepartmentList")
public class DepartmentList extends HttpServlet {
	private static final long serialVersionUID = 1L;
	final static Logger log = Logger.getLogger(DepartmentList.class);
    
    public DepartmentList() {
        super();
          }
   @Override
	protected void doGet(HttpServletRequest request, HttpServletResponse response) 
	{
		doPost(request, response);
}
	
	/**
	 * @see HttpServlet#doPost(HttpServletRequest request, HttpServletResponse response)
	 */
	protected void doPost(HttpServletRequest request, HttpServletResponse response)  {
		
		try {
			PrintWriter out=response.getWriter();
		} catch (IOException e1) {
			log.info(e1);
			log.error(e1.getMessage());
			e1.printStackTrace();
		}
		DepartmentService css=new DepartmentService();
		List<DepartmentsBean> ssab=css.getDepartmentList();
		
			JSONArray allDataArray = new JSONArray();
			

			    //if List not empty
			    if (!(ssab.size() ==0)) {

			        //Loop index size()
			        for(int index = 0; index < ssab.size(); index++) {
			            JSONObject eachData = new JSONObject();
			            try {
			            	eachData.put("depid", ssab.get(index).getDepid());
			                eachData.put("depcode", ssab.get(index).getDepcode());
			                eachData.put("depdes", ssab.get(index).getDescription());
			                eachData.put("abbre", ssab.get(index).getDepname());
			                } catch (JSONException e) {
			                	log.info(e);
			                	log.error(e.getMessage());
			                e.printStackTrace();
			            }
			            allDataArray.put(eachData);
			            }
			     /*   System.out.println(allDataArray+" Json array");*/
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
			 /*   System.out.println(jsonString+" value");*/
			    
			    Gson gson = new Gson();
			    String jsonArray = gson.toJson(jsonString);
				response.setContentType("application/json");
				try {
					response.getWriter().write(jsonString);
				} catch (IOException e) {
					log.info(e);
					log.error(e.getMessage());
					e.printStackTrace();
				}
	}
}
