package com.samridhi.exception;

import java.io.IOException;
import java.io.PrintWriter;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@WebServlet("/AppExceptionHandler")
public class AppExceptionHandler extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
  
    public AppExceptionHandler() {
        super();
      
    }

	
	protected void doGet(HttpServletRequest request, HttpServletResponse response)  {
		 try {
			processError(request, response);
		} catch (IOException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		} catch (ServletException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
	}

	
	protected void doPost(HttpServletRequest request, HttpServletResponse response) {
		 try {
			processError(request, response);
		} catch (IOException | ServletException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		 
	}
	 private void processError(HttpServletRequest request,
			 
             HttpServletResponse response) throws IOException, ServletException {
 
         // Analyze the servlet exception
 
         Throwable throwable = (Throwable) request
 
                 .getAttribute("javax.servlet.error.exception");
 
         Integer statusCode = (Integer) request
 
                 .getAttribute("javax.servlet.error.status_code");
 
         String servletName = (String) request
 
                 .getAttribute("javax.servlet.error.servlet_name");
         
         
         
         
 
         if (servletName == null) {
 
             servletName = "Unknown";
 
         }
 
         String requestUri = (String) request
 
                 .getAttribute("javax.servlet.error.request_uri");
 
         if (requestUri == null) {
 
             requestUri = "Unknown";
 
         }
 
  
 
         // Set response content type
 
           response.setContentType("text/html");
 
  
 
           PrintWriter out = response.getWriter();
 
           out.write("<html><head><title>Exception/Error Details</title></head><body>");
 
           if(statusCode != 500){
 
               out.write("<h3><u>Error Details</U></h3>");
               
               out.write("<strong>Status Code</strong>:"+statusCode+"<br>");
 
               out.write("<strong>Requested URI</strong>:"+requestUri);
 
           }
           else if(statusCode == 500)
           {
        	   out.write("<h3><u>Error Details</U></h3>");
               
               out.write("<H4>HTTP Version Not Supported</h4>");
 
               out.write("<strong>Status Code</strong>:"+statusCode+"<br>");
 
               out.write("<strong>Requested URI</strong>:"+requestUri);
        	   
           }
           else{
 
               out.write("<h3>Exception Details</h3>");
 
               out.write("<ul><li>Servlet Name:"+servletName+"</li>");
 
               out.write("<li>Exception Name:"+throwable.getClass().getName()+"</li>");
 
               out.write("<li>Requested URI:"+requestUri+"</li>");
 
               out.write("<li>Exception Message:"+throwable.getMessage()+"</li>");
 
               out.write("</ul>");
 
           }
 
  
 
           out.write("<br><br>");
 //String value=request.getContextPath();
           out.write("<a href=\"/samridhi/index.html\">Home Page</a>");
         //  out.write("<a href=/"+request.getContextPath()+"/index.html\">Home Page</a>");
           out.write("</body></html>");
 
     }

}
