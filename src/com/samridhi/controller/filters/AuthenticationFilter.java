package com.samridhi.controller.filters;
import org.apache.log4j.Logger;
import java.io.IOException;

import javax.servlet.Filter;
import javax.servlet.FilterChain;
import javax.servlet.FilterConfig;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebFilter;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

@WebFilter("/AuthenticationFilter")
public class AuthenticationFilter implements Filter {
	final static Logger log = Logger.getLogger(AuthenticationFilter.class);
	private ServletContext context;
	
	public void init(FilterConfig fConfig) throws ServletException {
		this.context = fConfig.getServletContext();
		this.context.log("Authentication Filter initialized");
	}
	
	public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)  {

		HttpServletRequest req = (HttpServletRequest) request;
		HttpServletResponse res = (HttpServletResponse) response;
		
		String uri = req.getRequestURI();
		//this.context.log("Requested Resource::"+uri);
		//log.info(uri);
		HttpSession session = req.getSession(false);
		//if(session == null && !(uri.endsWith("html") || uri.endsWith("LoginServlet")||uri.endsWith("css") ||uri.endsWith("js")||uri.endsWith("jpg")||uri.endsWith("jsp1")||uri.endsWith("gif")||uri.endsWith("woff")||uri.endsWith("ttf")||uri.endsWith("woff2"))){
		if(session == null && !(uri.endsWith("html") || uri.endsWith("LoginServlet")||uri.endsWith("css") ||uri.endsWith("js")||uri.endsWith("jpg")||uri.endsWith("jsp1")||uri.endsWith("gif")||uri.endsWith("map")||uri.endsWith("woff")||uri.endsWith("ttf")||uri.endsWith("woff2"))){	
		this.context.log("Unauthorized access request");
	
			//res.sendRedirect(req.getContextPath()+"/index.html");
		try {
			res.sendRedirect("/samridhi/index.html");
		} catch (IOException e) {
			log.info(e);
			log.error(e.getMessage());
			e.printStackTrace();
		}
		}else{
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
		
		
	}

	

	public void destroy() {
		//close any resources here
	}

}
