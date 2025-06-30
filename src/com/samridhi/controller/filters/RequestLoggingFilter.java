package com.samridhi.controller.filters;

import java.io.IOException;
import java.util.Enumeration;

import javax.servlet.Filter;
import javax.servlet.FilterChain;
import javax.servlet.FilterConfig;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebFilter;
import javax.servlet.http.Cookie;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpSession;

import org.apache.log4j.Logger;
/**
 * Servlet Filter implementation class RequestLoggingFilter
 */
@WebFilter("/samridhi/*")
public class RequestLoggingFilter implements Filter {
	final static Logger log = Logger.getLogger(RequestLoggingFilter.class);
	private ServletContext context;
	
	public void init(FilterConfig fConfig) throws ServletException {
		this.context = fConfig.getServletContext();
		this.context.log("RequestLoggingFilter initialized");
	}

	public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)  {
		HttpServletRequest req = (HttpServletRequest) request;
		
		 // --- Log JSESSIONID and Login Name ---
        HttpSession session = req.getSession(false); // Get existing session, don't create a new one
        String sessionId = null;
        String loginName = null;

        if (session != null) {
            sessionId = session.getId();
            // Assuming your login name is stored in the session under an attribute named "username"
            // You might need to change "username" to the actual attribute name you use in your LoginServlet
            Object usernameAttr = session.getAttribute("uname");
            if (usernameAttr != null) {
                loginName = usernameAttr.toString();
            }
        }

        // Log the information if available
        if (loginName != null || sessionId != null) {
            log.info("Request from User: " + (loginName != null ? loginName : "N/A") +
                     " (Session ID: " + (sessionId != null ? sessionId : "N/A") + ")" +
                     " for URI: " + req.getRequestURI());
        } else {
            // Log for unauthenticated requests, if desired
            log.info("Request from Unauthenticated User (No Session/Login) for URI: " + req.getRequestURI());
        }
		
		
		
		Enumeration<String> params = req.getParameterNames();
		while(params.hasMoreElements()){
		    String name = params.nextElement();
		    String value = request.getParameter(name);
		    // Be cautious about logging sensitive data like passwords!
		    if (!"password".equalsIgnoreCase(name) && !"creditCardNumber".equalsIgnoreCase(name)) { // Example of filtering
		        log.info("Request Params from " + req.getRemoteAddr() + ": {" + name + "=" + value + "}");
		    } else {
		        log.info("Request Params from " + req.getRemoteAddr() + ": {" + name + "=***** (masked)");
		    }
		}
		
		Cookie[] cookies = req.getCookies();
		if(cookies != null){
		    for(Cookie cookie : cookies){
		        // Be cautious about logging session IDs or other sensitive cookie values!
		        if (!"JSESSIONID".equalsIgnoreCase(cookie.getName())) { // Example of filtering
		            log.info("Cookie from " + req.getRemoteAddr() + ": {" + cookie.getName() + "=" + cookie.getValue() + "}");
		        } else {
		             log.info("Cookie from " + req.getRemoteAddr() + ": {" + cookie.getName() + "=***** (masked)");
		        }
		    }
		}

		
		
/*		Cookie[] cookies = req.getCookies();
		if(cookies != null){
			for(Cookie cookie : cookies){
				//this.context.log(req.getRemoteAddr() + "::Cookie::{"+cookie.getName()+","+cookie.getValue()+"}");
			}
		}*/
		// pass the request along the filter chain
		try {
			chain.doFilter(request, response);
		} catch (IOException e) {
			log.info(e);
			log.error(e.getMessage());
			e.printStackTrace();
		} catch (ServletException e) {
			log.info(e);
			log.error(e.getMessage());
			e.printStackTrace();
		}
	}

	public void destroy() {
		//we can close resources here
	}

}
