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
import org.apache.log4j.Logger;
@WebServlet("/GetDepartmentValues")
public class GetDepartmentValues extends HttpServlet {
	private static final long serialVersionUID = 1L;

final static Logger log = Logger.getLogger(GetDepartmentValues.class);
    
    public GetDepartmentValues() {
        super();
          }

	@Override
	protected void doGet(HttpServletRequest request, HttpServletResponse response) 
	{
		// TODO Auto-generated method stub
		try {
			PrintWriter out=response.getWriter();
			String oper=request.getParameter("operation");
			String id=request.getParameter("depid");
			
			DepartmentService ys=new DepartmentService();
			
			if(oper.equals("cldept"))
			{
  		  List<DepartmentsBean> delist=ys.getDepartmentList();
  		  Gson json=new Gson();
  		  String departmentlist=json.toJson(delist);
  		  response.setContentType("text/html");
  		  response.getWriter().write(departmentlist);
		} 
		
			
			
		}
			catch (IOException e) {
				log.info(e);
				log.error(e.getMessage());
			e.printStackTrace();
		}
	}

	/**
	 * @see HttpServlet#doPost(HttpServletRequest request, HttpServletResponse response)
	 */
	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		// TODO Auto-generated method stub
		doGet(request, response);
	}

}
