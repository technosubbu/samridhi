package com.samridhi.controller.staffs.personaldetails;

import java.io.IOException;
import java.io.PrintWriter;

import java.util.List;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.samridhi.bean.staffs.StaffBean;
import com.samridhi.service.staffs.StaffsDetailsService;

import com.google.gson.Gson;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

@WebServlet("/IDBasedStaffDetails")
public class IDBasedStaffDetails extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
    
    public IDBasedStaffDetails() {
        super();
          }
    /*https://stackoverflow.com/questions/29469366/pass-json-data-to-servlet-dopost-with-jquery-ajax
     * 
     * https://stackoverflow.com/questions/12600827/jquery-ajax-call-to-servlet-get-data-as-json
*/	@Override
	protected void doGet(HttpServletRequest request, HttpServletResponse response) 
	{
		try {
			PrintWriter out=response.getWriter();
		} catch (IOException e1) {
			e1.printStackTrace();
		}
		String empid=request.getParameter("empidvalue");
		
		
		StaffsDetailsService css=new StaffsDetailsService();
		List<StaffBean> ssab=css.getStaffsDetailsBasedonStaffid(empid);
			JSONArray allDataArray = new JSONArray();
			//List<BaseClassBean> sList = new ArrayList<String>();

			    //if List not empty
			    if (!(ssab.size() ==0)) {

			        //Loop index size()
			        for(int index = 0; index < ssab.size(); index++) {
			            JSONObject eachData = new JSONObject();
			            try {
			            
			            	eachData.put("qeukgempphoto", ssab.get(index).getStaffphoto());
			               
			              		                
			                } catch (JSONException e) {
			                e.printStackTrace();
			            }
			            allDataArray.put(eachData);
			            }
			       // System.out.println(allDataArray+" Json array");
			    } else {
			        //Do something when sList is empty
			    }
			    //Finally, add the JSONArray to a JSONObject.
			    JSONObject root = new JSONObject();
			    try {
			        root.put("data", allDataArray);
			        /*System.out.println(root+" Json object");*/
			    } catch (JSONException e) {
			        e.printStackTrace();
			    }
			    String jsonString = root.toString();
			    //System.out.println(jsonString+" value");
			    
			    Gson gson = new Gson();
			    String jsonArray = gson.toJson(jsonString);
				response.setContentType("application/json");
				try {
					response.getWriter().write(jsonString);
				} catch (IOException e) {
					// TODO Auto-generated catch block
					e.printStackTrace();
				}
}
	
	/**
	 * @see HttpServlet#doPost(HttpServletRequest request, HttpServletResponse response)
	 */
	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		
		doHead(request, response);
	}
}
