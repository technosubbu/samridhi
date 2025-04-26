package com.samridhi.ant.dao.authentication;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import com.samridhi.ant.bean.authentication.AuthTable;
import com.samridhi.ant.dao.connection.DbCon;

public class AuthTableDao {
	//create=======================================
		public AuthTable create(AuthTable bb) 
			{

			Connection c = new DbCon().getconnection();
			PreparedStatement ps = null;
			AuthTable bbean=new AuthTable();
			
			try {
				ps = c.prepareStatement("insert into studentiddate(authid,date) values(?,?)");
				ps.setString(1, null);
				ps.setString(2, bb.getDatevalue());
				ps.executeUpdate();
				bbean.setDatevalue(bb.getDatevalue());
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
		public AuthTable getDateDB(String datevalue) {
			Connection c=null;
			AuthTable bbean=null;
			PreparedStatement s=null;
			ResultSet rs=null;
			List<AuthTable>l=new ArrayList<AuthTable>();
			try{
				
				c=new DbCon().getconnection();
				c.setAutoCommit(false);
				s=c.prepareStatement("select distinct date from studentiddate where date=?");
				s.setString(1, datevalue);
				
				 rs=s.executeQuery();
				 c.commit();
				while(rs.next())
				{
					bbean=new AuthTable();
					bbean.setDatevalue(rs.getString("date"));
					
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

		/*public List<AuthTable> getLastAuthId(AuthTable at) {
			Connection c=null;
			AuthTable bbean=null;
			PreparedStatement s=null;
			ResultSet rs=null;
			List<AuthTable>list=new ArrayList<AuthTable>();
			try{
				
				c=new DbCon().getconnection();
				c.setAutoCommit(false);
				s=c.prepareStatement("select authid from studentiddate order by authid desc limit 1");
				rs=s.executeQuery();
				c.commit();
				while(rs.next())
				{
					bbean=new AuthTable();
					bbean.setAuthid(rs.getString("authid"));
					
					list.add(bbean);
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
				return list;
			
		}*/
		
		public AuthTable getLastAuthId(AuthTable bb)
		{
			Connection cn=null;
			//List<AuthTable> al=new ArrayList<AuthTable>();
			AuthTable al=new AuthTable();
			ResultSet rs=null;
			PreparedStatement s=null;
			try {
				cn=new DbCon().getconnection();
				cn.setAutoCommit(false);
				s = cn.prepareStatement("select authid from studentiddate order by authid desc limit 1");
			
				rs = s.executeQuery();
				cn.commit();
				while(rs.next())
				{
					bb=new AuthTable();
					bb.setAuthid(rs.getString("authid"));
					String authid=bb.getAuthid();
					//System.out.println(authid);
					//al.add(bb);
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
			return bb;
		}	
		
		/*
		//Get all Department List
				public List<SessionBean> getAllSessionList(SessionBean bb)
				{
					Connection cn=null;
					List<SessionBean> al=new ArrayList<SessionBean>();
					ResultSet rs=null;
					PreparedStatement s=null;
					try {
						cn=new DbCon().getconnection();
						cn.setAutoCommit(false);
						s = cn.prepareStatement("select sid,session,description,status from session");
					
						rs = s.executeQuery();
						cn.commit();
						while(rs.next())
						{
							bb=new SessionBean();
							bb.setSid(rs.getString("sid"));
							bb.setSession(rs.getString("session"));
							bb.setDescription(rs.getString("description"));
							bb.setStatus(rs.getString("status"));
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
				
				
				public List<SessionBean> getActiveSessionDetail(SessionBean bb) {
					List<SessionBean> list=null;
					SessionBean bbean=null;
					Connection c=null;
					PreparedStatement ps=null;
					ResultSet rs=null;
					try {
						list=new ArrayList<SessionBean>();
						bbean=new SessionBean();
						c=new DbCon().getconnection();
						c.setAutoCommit(false);
						ps=c.prepareStatement("select sid,session,description,status from session where status=?");
						ps.setString(1, bb.getStatus());
						rs=ps.executeQuery();
						c.commit();
						while(rs.next())
						{
							bbean=new SessionBean();
							bbean.setSid(rs.getString("sid"));
							bbean.setSession(rs.getString("session"));
							bbean.setDescription(rs.getString("description"));
							bbean.setStatus(rs.getString("status"));
							
							list.add(bbean);
										}
					} catch (SQLException e) {
						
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
						 try {
						 c.close();
						 rs.close();
						 ps.close();
						  }
						catch (SQLException e)
						 {
						System.out.println("Error"+e);	 
						 }
						}
					return list;
				}
				
				
				public List<SessionBean> getSessionDetail(SessionBean bb) {
					List<SessionBean> list=null;
					SessionBean bbean=null;
					Connection c=null;
					PreparedStatement ps=null;
					ResultSet rs=null;
					try {
						list=new ArrayList<SessionBean>();
						bbean=new SessionBean();
						c=new DbCon().getconnection();
						c.setAutoCommit(false);
						ps=c.prepareStatement("select sid,session,description,status from session where sid=?");
						ps.setString(1, bb.getSid());
						rs=ps.executeQuery();
						c.commit();
						while(rs.next())
						{
							bbean=new SessionBean();
							bbean.setSid(rs.getString("sid"));
							bbean.setSession(rs.getString("session"));
							bbean.setDescription(rs.getString("description"));
							bbean.setStatus(rs.getString("status"));
							
							list.add(bbean);
										}
					} catch (SQLException e) {
						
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
						 try {
						 c.close();
						 rs.close();
						 ps.close();
						  }
						catch (SQLException e)
						 {
						System.out.println("Error"+e);	 
						 }
						}
					return list;
				}
				
				public SessionBean UpdateSession(SessionBean cb) {
					Connection c=null;
					PreparedStatement ps=null;
				
					SessionBean sbean=null;
				try {
					sbean=new SessionBean();
					c=new DbCon().getconnection();
					c.setAutoCommit(false);
					ps=c.prepareStatement("update session set session=?,description=?,status=? where sid=?");
					ps.setString(1, cb.getSession());
					ps.setString(2, cb.getDescription());
					ps.setString(3,cb.getStatus());
					ps.setString(4, cb.getSid());
					
					ps.executeUpdate();
					c.commit();
					sbean.setSid(cb.getSid());
					
				} catch (SQLException e) {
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
					 try {
					 c.close();
					 ps.close();
					  }
					catch (SQLException e)
					 {
					System.out.println("Error"+e);	 
					 }
					}
						return sbean; 
				}
					
				@SuppressWarnings("finally")
				public SessionBean deleteSession(SessionBean sb) {
					 
					Connection c=null;
					PreparedStatement ps=null;
					SessionBean sbean=null;
					String sid=sb.getSid();
					System.out.println("Session Id value is: "+sid);
					try {
						sbean=new SessionBean();
						c=new DbCon().getconnection();
						c.setAutoCommit(false);
						ps=c.prepareStatement("delete from session where sid=?");
						ps.setString(1,sid);
						ps.executeUpdate();
						c.commit();
						sbean.setSid(sid);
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
					return sbean;
					}

				}*/
				}
