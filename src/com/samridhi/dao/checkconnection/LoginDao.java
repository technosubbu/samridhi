package com.samridhi.dao.checkconnection;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

/*import com.cms.bean.departments.DepartmentsBean;*/
import com.samridhi.bean.usrmgmt.LoginBean;
import com.samridhi.dao.connection.DbCon;
import org.apache.log4j.Logger;
	public class LoginDao  {
		
		final static Logger log = Logger.getLogger(LoginDao.class);
		
		/*@SuppressWarnings("resource")
		public LoginBean logcheck(LoginBean lb)
		{
		
		String uname=lb.getUsername();
		String password=lb.getPassword();
		String role=lb.getRole();
		String dept=lb.getDepartment();
		//System.out.println("role: "+role);
		//System.out.println("Department"+dept);
		
		//System.out.println("dao");				
		Connection c= null;
		Statement s=null;
		ResultSet rs=null;
		try{
			c=new DbCon().getconnection();
			c.setAutoCommit(false);
		s=c.createStatement();
		 rs=s.executeQuery("select username,password,role,department from user");
		 c.commit();
		while(rs.next())
		{
			String u=rs.getString("username");
			String p=rs.getString("password");
			String r=rs.getString("role");
			String d=rs.getString("department");
			if(uname.equals("null") && password==null &&role==null && dept==null)
			{
				System.out.println("Message for null");
				return "ERROR";
			}
			
			if(uname.equals(u)&&password.equals(p) && r.equals(role)&&d.equals(dept)&&r.equals("admin"))
				{
				
				return "admin";
				}
			
			
			else if(uname.equals(u)&&password.equals(p)&& r.equals("principle"))
				{return "principle";}
			
			else if(uname.equals(u)&&password.equals(p)&& r.equals("student"))
				{return "student";}
			
			else if(uname.equals(u)&&password.equals(p)&& r.equals("hod"))
			{return "hod";}
			
			else if(uname.equals(u)&&password.equals(p)&& r.equals("incharge"))
			{return "incharge";}
			
			else if(uname.equals(u)&&password.equals(p)&& r.equals("staff"))
			{
				return "staff";}
			
			}
		}
		
		catch(SQLException e)
		{
			
			System.out.println("Error"+e);e.printStackTrace();
			try{
				c.rollback();
			}
			catch(SQLException e1)
			{
				System.out.println(e1.getMessage());
			}
		}
		 finally
		 {
			 
			 DbCon dc=new DbCon();
			 dc.closeConnection(c); 
			 try{
			 rs.close();
			 s.close();
			 c.close();
		 }
			catch (SQLException e)
			 {
			System.out.println("Error"+e);	 
			 }
			 }
		return "ERROR";
		}*/
		
		public LoginBean logcheck(String username,String password,String type) {
			String role="error";
			Connection c=null;
			LoginBean bbean=null;
			PreparedStatement s=null;
			ResultSet rs=null;
			System.out.println("This is dao layer: "+username+", "+password+" ,"+type);
			//List<LoginBean>l=new ArrayList<LoginBean>();
		/*	LoginBean l=new LoginBean();*/
			try{
				
				c=new DbCon().getconnection();
				c.setAutoCommit(false);
				s=c.prepareStatement("select distinct userid,name,username,password,type,role from user "
						+ "where username=? and password=? and type=?");
				s.setString(1, username);
				s.setString(2, password);
				s.setString(3, type);
				 rs=s.executeQuery();
				 c.commit();
				while(rs.next())
				{
					bbean=new LoginBean();
					/*
					
					bbean.setFacid(rs.getString("facid"));*/
					/*bbean.setDepcode(rs.getString("department"));*/
					bbean.setUsername(rs.getString("username"));
					bbean.setRole(rs.getString("role"));
					bbean.setType(rs.getString("type"));
					//role=bbean.getRole();
							//System.out.println(bbean.getUsername()+" this is getted username");			
					
					/*l.add(bbean);*/
				}
			}catch (SQLException e) {
				log.info(e);
				log.error(e.getMessage());
				//e.printStackTrace();
				try{
					c.rollback();
				}catch(SQLException e1)
				{
					log.info(e1);
					log.error(e1.getMessage());
					//System.out.println(e1.getMessage());
				}
				}
			finally{
				try {
				
				 c.close();
				 s.close();
				 rs.close();
				  }
				catch (SQLException e)
				 {
				//System.out.println("Error"+e);
				log.info(e);
				log.error(e.getMessage());
				 }
				 }
				return bbean;
			
		}
		
	}
