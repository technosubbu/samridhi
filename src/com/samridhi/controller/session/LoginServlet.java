/*Avoid multiple logins
 * 
 * https://www.programmersought.com/article/90992319193/
*/
package com.samridhi.controller.session;

import java.io.IOException;
import java.io.PrintWriter;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

import javax.servlet.RequestDispatcher;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.Cookie;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import com.samridhi.bean.authentication.AuthTable;
import com.samridhi.bean.usrmgmt.LoginBean;
import com.samridhi.controller.cryptTool.CryptUtil;
import com.samridhi.service.usermgmt.UserMgmt;
import org.apache.log4j.Logger;

@WebServlet("/LoginServlet")
public class LoginServlet extends HttpServlet {
	private static final long serialVersionUID = 1L;
	/*private final String user = "admin";
	private final String password = "admin";*/
	final static Logger log = Logger.getLogger(LoginServlet.class);

	protected void doPost(HttpServletRequest request,
			HttpServletResponse response){
		
		//date value insert into db for authentication
		String formatdate="yyyy/MM/dd";
		DateTimeFormatter dtf=DateTimeFormatter.ofPattern(formatdate);
		LocalDateTime now=LocalDateTime.now();
		//System.out.println(dtf.format(now));
		String datevalue=dtf.format(now);
		int value=0;
		LoginBean lb=new LoginBean();
		LoginBean getlb=null;
		AuthTable at=new AuthTable();
		UserMgmt um=new UserMgmt();
		AuthTable at1=new AuthTable();
		
		at=um.getAuthList(); //
		
		
		String authid="0";
		authid=at.getAuthid();
		System.out.println("get DB last record authid  "+authid);
		if(authid!=null)
		{
		value=Integer.parseInt(authid);
		}
		else
		{
			value=0;
		}

		//user name and password get values
		
		String uservalidate="error";
		
		String username=null;
		String depcode=null;
		//String facid=null;
		
		String user = request.getParameter("uname");
		//System.out.println(user);
		String password = request.getParameter("pass");
		String type=request.getParameter("type");
		
		//System.out.println(user+password+type);
		
		password=CryptUtil.encode(password);
	
		
		//String dept=request.getParameter("department");
		
		
		lb.setUsername(user);
		lb.setPassword(password);
		lb.setType(type);
		//lb.setDepartment(dept);
		
		
		getlb=um.getUserDetail(lb);
		//username=getlb.getUsername();
	//	facid=getlb.getFacid();
	
		//System.out.println("value "+user+" ,"+getlb.getType());
		
		if(authid==null || authid.equals(null) || value<=90)
		{
			
			//System.out.println("if part authid is null");
			at.setDatevalue(datevalue);
			at1=um.createNewAuthentication(at);
			
			if(getlb!=null)
			{
				//System.out.println("getlb is not equalto null");
				username=getlb.getUsername();
				//facid=getlb.getFacid();
				uservalidate=getlb.getType();
				//System.out.println();
			//facid=getlb.getFacid();
			}
			//System.out.println(uservalidate+" This is user role");
			if(uservalidate=="error" || uservalidate.equals(null)||uservalidate==null||uservalidate.equals("error"))
			{
				RequestDispatcher rd = getServletContext().getRequestDispatcher("/index.html");
				PrintWriter out;
				try {
					out = response.getWriter();
					out.println("<script language='Javascript'>");
					out.println("alert('Please Check your values in clear')");
					out.println("</script>"); 
				
					rd.include(request, response);
				} catch (ServletException | IOException e) {
					log.info(e);
					log.error(e.getMessage());
					e.printStackTrace();
				}
			}
			if(uservalidate.equals("ant"))
				{	
				HttpSession session = request.getSession();
				session.setAttribute("uname", user);
				//setting session to expiry in 30 mins
				session.setMaxInactiveInterval(-1);
				Cookie userName = new Cookie("cookiename", user);
				userName.setMaxAge(-1);
				response.addCookie(userName);
				//System.out.println("this page Login servlet");
				try {
					response.sendRedirect(request.getContextPath()+"/portal/home.jsp");
				} catch (IOException e) {
					log.info(e);
					log.error(e.getMessage());
					e.printStackTrace();
				}
				
			}
					else if(uservalidate.equals("accounts"))
					{
						//depcode=getlb.getDepcode();
						//System.out.println(depcode);
						HttpSession session = request.getSession();
						session.setAttribute("uname", user);
						session.setAttribute("username", username);
						//session.setAttribute("facid", facid);
						session.setAttribute("depcode", depcode);
						//setting session to expiry in 30 mins
						session.setMaxInactiveInterval(60*60*24);
						Cookie userName = new Cookie("cookiename", user);
						userName.setMaxAge(15*60);
						response.addCookie(userName);
						//System.out.println("this page Login servlet");
						try {
							response.sendRedirect(request.getContextPath()+"/portal/acchome.jsp");
						} catch (IOException e) {
							log.info(e);
							log.error(e.getMessage());
							e.printStackTrace();
						}
				}
			
					else if(uservalidate.equals("inventory"))
					{
						//depcode=getlb.getDepcode();
						//System.out.println(depcode);
						HttpSession session = request.getSession();
						session.setAttribute("uname", user);
						session.setAttribute("username", username);
						//session.setAttribute("facid", facid);
						session.setAttribute("depcode", depcode);
						//setting session to expiry in 30 mins
						session.setMaxInactiveInterval(60*60*24);
						Cookie userName = new Cookie("cookiename", user);
						userName.setMaxAge(15*60);
						response.addCookie(userName);
						//System.out.println("this page Login servlet");
						try {
							response.sendRedirect(request.getContextPath()+"/portal/invhome.jsp");
						} catch (IOException e) {
							log.info(e);
							log.error(e.getMessage());
							e.printStackTrace();
						}
				}
			
					else if(uservalidate.equals("stock"))
					{
						
						HttpSession session = request.getSession();
						session.setAttribute("uname", user);
						session.setAttribute("username", username);
						//session.setAttribute("facid", facid);
						session.setAttribute("depcode", depcode);
						//setting session to expiry in 30 mins
						session.setMaxInactiveInterval(60*60*24);
						Cookie userName = new Cookie("cookiename", user);
						userName.setMaxAge(15*60);
						response.addCookie(userName);
						//System.out.println("this page Login servlet");
						try {
							response.sendRedirect(request.getContextPath()+"/portal/stockhome.jsp");
						} catch (IOException e) {
							log.info(e);
							log.error(e.getMessage());
							e.printStackTrace();
						}
				}
			
					else{
				RequestDispatcher rd = getServletContext().getRequestDispatcher("/index.html");
				PrintWriter out;
				try {
					out = response.getWriter();
					out.println("<script language='Javascript'>");
					out.println("alert('Please Check your values in clear')");
					out.println("</script>"); 
					rd.include(request, response);
				} catch (ServletException | IOException e) {
					log.info(e);
					log.error(e.getMessage());
					e.printStackTrace();
				}
					}
			}
		else
			{
				//System.out.println("date else part");
				RequestDispatcher rd = getServletContext().getRequestDispatcher("/index.html");
				PrintWriter out;
				try {
					out = response.getWriter();
					out.println("<script language='Javascript'>");
					out.println("alert('Please Check your values in clear')");
					out.println("</script>"); 
				
					rd.include(request, response);
				} catch (ServletException | IOException e) {
					log.info(e);
					log.error(e.getMessage());
					e.printStackTrace();
				}
				}
				}
			}