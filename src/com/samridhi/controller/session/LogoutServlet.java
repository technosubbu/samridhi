package com.samridhi.controller.session;

import java.io.IOException;

import javax.servlet.annotation.WebServlet;
import javax.servlet.http.Cookie;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import org.apache.log4j.Logger;

@WebServlet("/portal/LogoutServlet")
public class LogoutServlet extends HttpServlet {
	private static final long serialVersionUID = 1L;
	final static Logger log = Logger.getLogger(LogoutServlet.class);
    protected void doPost(HttpServletRequest request, HttpServletResponse response) {
    	response.setContentType("text/html");
    	Cookie[] cookies = request.getCookies();
    	if(cookies != null){
    	for(Cookie cookie : cookies){
    		if(cookie.getName().equals("JSESSIONID")){
    			//System.out.println("JSESSIONID="+cookie.getValue());
    			break;
    		}
    	}
    	}
    	HttpSession session = request.getSession();
    	session.removeAttribute("uname");
    	//System.out.println("College management User="+session.getAttribute("uname"));
    	session.invalidate();
    	try {
			response.sendRedirect("/samridhi/index.html");
		} catch (IOException e) {
			log.info(e);
			log.error(e.getMessage());
			e.printStackTrace();
		}
    }

}
