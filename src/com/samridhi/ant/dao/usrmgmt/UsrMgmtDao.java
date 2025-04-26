package com.samridhi.ant.dao.usrmgmt;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import com.samridhi.ant.bean.usrmgmt.UsrMgmtBean;
import com.samridhi.ant.dao.connection.DbCon;

public class UsrMgmtDao {
	//create=======================================
		public UsrMgmtBean create(UsrMgmtBean bb) 
			{
			Connection c = new DbCon().getconnection();
			PreparedStatement ps = null;
			UsrMgmtBean bbean=new UsrMgmtBean();
			
			try {
				ps = c.prepareStatement("insert into user(userid,name,role,username,password) values(?,?,?,?,?)");

				ps.setString(1, null);
				ps.setString(2,	bb.getName());
				
				ps.setString(4, bb.getRole());
				ps.setString(5, bb.getUsername());
				ps.setString(6, bb.getPassword());
				
				ps.executeUpdate();
				
				bbean.setUsername(bb.getUsername());
				
				
			} catch (SQLException e) {
				
				e.printStackTrace();
			}
			finally{
				try {
				DbCon dc=new DbCon();
				 dc.closeConnection(c);
				 c.close();
				 ps.close();
				  }
				catch (SQLException e)
				 {
				System.out.println("Error"+e);
				 }
				 }
			return bbean;
	}

		public UsrMgmtBean get(String username) {
			Connection c=null;
			UsrMgmtBean bbean=null;
			PreparedStatement s=null;
			ResultSet rs=null;
			List<UsrMgmtBean>l=new ArrayList<UsrMgmtBean>();
			try{
				
				c=new DbCon().getconnection();
				c.setAutoCommit(false);
				s=c.prepareStatement("select distinct username from user where username=?");
				s.setString(1,username);
				rs=s.executeQuery();
				 c.commit();
				while(rs.next())
				{
					bbean=new UsrMgmtBean();
					bbean.setUsername(rs.getString("username"));
					
					l.add(bbean);
				}
			}catch (SQLException e) {
				
				e.printStackTrace();
				try{
					c.rollback();
				}catch(SQLException e1)
				{
					System.out.println(e1.getMessage());
				}
				}
			finally{
				try {
				DbCon dc=new DbCon();
				 dc.closeConnection(c);
				 c.close();
				 s.close();
				 rs.close();
				  }
				catch (SQLException e)
				 {
				System.out.println("Error"+e);

				 }
				 }
				return bbean;
			
		}
		
		/*public List<UsrMgmtBean> getAllUserList(UsrMgmtBean bb)
		{
			Connection cn=null;
			List<UsrMgmtBean> al=new ArrayList<UsrMgmtBean>();
			ResultSet rs=null;
			PreparedStatement s=null;
			String role="staff";
			try {
				cn=new DbCon().getconnection();
				cn.setAutoCommit(false);
				s = cn.prepareStatement("select u.userid,u.name,u.facid,f.emailid,d.abbrevation,u.role,u.username,u.password,u.department "
						+ "from user as u inner join departments as d on d.depcode=u.department inner join "
						+ "facdetails as f on f.facid=u.facid where u.role=?");
				s.setString(1, role);
				rs = s.executeQuery();
				
				cn.commit();
				while(rs.next())
				{
					bb=new UsrMgmtBean();
					bb.setUserid(rs.getString("u.userid"));
					bb.setName(rs.getString("u.name"));
					bb.setMailaddress(rs.getString("f.emailid"));
					bb.setUsername(rs.getString("u.username"));
					
					bb.setPassword(rs.getString("u.password"));
					
					bb.setRole(rs.getString("u.role"));
				
					
					al.add(bb);
				}
			} catch (SQLException e) {
			
				e.printStackTrace();
				try{
					cn.rollback();
				}
				catch(SQLException e1)
				{
					System.out.println(e1.getMessage());
				}
			}
			finally{
				try {
				DbCon dc=new DbCon();
				 dc.closeConnection(cn);
				 cn.close();
				 s.close();
				 rs.close();
				  }
				catch (SQLException e)
				 {
				System.out.println("Error"+e);	 
				 }
				 }
			return al;
		}
		
		public List<UsrMgmtBean> getForgotUserDetails(UsrMgmtBean bb)
		{
			Connection cn=null;
			List<UsrMgmtBean> al=new ArrayList<UsrMgmtBean>();
			ResultSet rs=null;
			PreparedStatement s=null;
			try {
				cn=new DbCon().getconnection();
				cn.setAutoCommit(false);
				s = cn.prepareStatement("select distinct u.userid,u.name,u.facid,f.emailid,d.abbrevation,u.role,u.username,u.password,u.department "
						+ "from user as u inner join departments as d on d.depcode=u.department inner join "
						+ "facdetails as f on f.facid=u.facid where u.password=?");
				s.setString(1, bb.getPassword());
				rs = s.executeQuery();
				cn.commit();
				while(rs.next())
				{
					bb=new UsrMgmtBean();
					bb.setUserid(rs.getString("u.userid"));
					bb.setName(rs.getString("u.name"));
					bb.setMailaddress(rs.getString("f.emailid"));
					bb.setUsername(rs.getString("u.username"));
				
					bb.setPassword(rs.getString("u.password"));
			
					bb.setRole(rs.getString("u.role"));
				
					al.add(bb);
				}
			} catch (SQLException e) {
			
				e.printStackTrace();
				try{
					cn.rollback();
				}
				catch(SQLException e1)
				{
					System.out.println(e1.getMessage());
				}
			}
			finally{
				try {
				DbCon dc=new DbCon();
				 dc.closeConnection(cn);
				 cn.close();
				 s.close();
				 rs.close();
				  }
				catch (SQLException e)
				 {
				System.out.println("Error"+e);	 
				 }
				 }
			return al;
		}
		
		public UsrMgmtBean deleteUser(UsrMgmtBean sb) {
			 
			Connection c=null;
			PreparedStatement ps=null;
			UsrMgmtBean sbean=null;
			String userid=sb.getUserid();
				try {
				sbean=new UsrMgmtBean();
				c=new DbCon().getconnection();
				c.setAutoCommit(false);
				ps=c.prepareStatement("delete from user where userid=?");
				ps.setString(1,userid);
				ps.executeUpdate();
				c.commit();
				sbean.setUserid(userid);
				} 
			catch (SQLException e) {

				e.printStackTrace();
				try{
					c.rollback();
				}
				catch(SQLException e1)
				{
					System.out.println(e1.getMessage());
				}
			}
			
			finally{
				
				DbCon dc=new DbCon();
				 dc.closeConnection(c);
			try{
				 ps.close();
				 c.close();
				  }
				catch (SQLException e)
				 {
				System.out.println("Error"+e);	 
				 }
			
			}
				return sbean;
		}*/
		
		
				
				}
