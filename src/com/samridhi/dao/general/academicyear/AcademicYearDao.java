package com.samridhi.dao.general.academicyear;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;


import com.samridhi.bean.general.academicyear.AcademicyearBean;
import com.samridhi.dao.connection.DbCon;



public class AcademicYearDao {
	//create=======================================
		public AcademicyearBean create(AcademicyearBean bb) 
			{

			Connection c = new DbCon().getconnection();
			PreparedStatement ps = null;
			AcademicyearBean bbean=new AcademicyearBean();
			

			try {
				ps = c.prepareStatement("insert into academicyear(acadid,academicyear,description,status) values(?,?,?,?)");

				ps.setString(1, null);
				ps.setString(2, bb.getAcademicyear());
				ps.setString(3, bb.getDescription());
				ps.setString(4, bb.getStatus());
				ps.executeUpdate();
				
				bbean.setAcademicyear(bb.getAcademicyear());
				
				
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

		public AcademicyearBean get(String yearcode) {
			Connection c=null;
			AcademicyearBean bbean=null;
			PreparedStatement s=null;
			ResultSet rs=null;
			List<AcademicyearBean>l=new ArrayList<AcademicyearBean>();
			try{
				
				c=new DbCon().getconnection();
				c.setAutoCommit(false);
				s=c.prepareStatement("select distinct academicyear, description from academicyear where academicyear=?");
			
				s.setString(1, yearcode);
				
				 rs=s.executeQuery();
				 c.commit();
				while(rs.next())
				{
					bbean=new AcademicyearBean();
					bbean.setAcademicyear(rs.getString("academicyear"));
					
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
		
		//Get all Department List
				public List<AcademicyearBean> getAcademicYearList(AcademicyearBean bb)
				{
					Connection cn=null;
					List<AcademicyearBean> al=new ArrayList<AcademicyearBean>();
					ResultSet rs=null;
					PreparedStatement s=null;
					try {
						cn=new DbCon().getconnection();
						cn.setAutoCommit(false);
						s = cn.prepareStatement("select acadid,academicyear,description,status from academicyear");
					
						rs = s.executeQuery();
						cn.commit();
						while(rs.next())
						{
							bb=new AcademicyearBean();
							bb.setAcadid(rs.getString("acadid"));
							bb.setAcademicyear(rs.getString("academicyear"));
							bb.setDescription(rs.getString("description"));
							bb.setStatus(rs.getString("status"));
							al.add(bb);
						}
					} catch (SQLException e) {
					
						e.printStackTrace();
					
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
				
				public List<AcademicyearBean> getStatusBasedAcademicYearList(AcademicyearBean bb)
				{
					Connection cn=null;
					List<AcademicyearBean> al=new ArrayList<AcademicyearBean>();
					ResultSet rs=null;
					PreparedStatement s=null;
					try {
						cn=new DbCon().getconnection();
						cn.setAutoCommit(false);
						s = cn.prepareStatement("select acadid,academicyear,description,status from academicyear where status=?");
						s.setString(1, bb.getStatus());
						rs = s.executeQuery();
						cn.commit();
						while(rs.next())
						{
							bb=new AcademicyearBean();
							bb.setAcadid(rs.getString("acadid"));
							bb.setAcademicyear(rs.getString("academicyear"));
							bb.setDescription(rs.getString("description"));
							bb.setStatus(rs.getString("status"));
							al.add(bb);
						}
					} catch (SQLException e) {
					
						e.printStackTrace();
						System.out.println(e+"welcome");
						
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
				
				public List<AcademicyearBean> getAcademicYearDetail(AcademicyearBean bb) {
					List<AcademicyearBean> list=null;
					AcademicyearBean bbean=null;
					Connection c=null;
					PreparedStatement ps=null;
					ResultSet rs=null;
					try {
						list=new ArrayList<AcademicyearBean>();
						bbean=new AcademicyearBean();
						c=new DbCon().getconnection();
						c.setAutoCommit(false);
						ps=c.prepareStatement("select acadid,academicyear,description, status from academicyear where acadid=?");
						ps.setString(1, bb.getAcadid());
						rs=ps.executeQuery();
						c.commit();
						while(rs.next())
						{
							bbean=new AcademicyearBean();
							bbean.setAcadid(rs.getString("acadid"));
							bbean.setAcademicyear(rs.getString("academicyear"));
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

				public AcademicyearBean updateAcademicYear(AcademicyearBean cb) {
					Connection c=null;
					PreparedStatement ps=null;
				
				AcademicyearBean sbean=null;
				try {
					sbean=new AcademicyearBean();
					c=new DbCon().getconnection();
					c.setAutoCommit(false);
					ps=c.prepareStatement("update academicyear set academicyear=?,description=?,status=? where acadid=?");
					ps.setString(1, cb.getAcademicyear());
					ps.setString(2, cb.getDescription());
					ps.setString(3,cb.getStatus());
					ps.setString(4, cb.getAcadid());
					
					ps.executeUpdate();
					c.commit();
					sbean.setAcadid(cb.getAcadid());
					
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
				
		
				public AcademicyearBean deleteAcademicYear(AcademicyearBean sb) {
					 
					Connection c=null;
					PreparedStatement ps=null;
					AcademicyearBean sbean=null;
					String acadid=sb.getAcadid();
					try {
						sbean=new AcademicyearBean();
						c=new DbCon().getconnection();
						c.setAutoCommit(false);
						ps=c.prepareStatement("delete from academicyear where acadid=?");
						ps.setString(1,acadid);
						ps.executeUpdate();
						c.commit();
						sbean.setAcadid(acadid);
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
					}

				
				
				//Get staff basic details List
				
				/*public List<AcademicyearBean> getEmpCodeIncre(AcademicyearBean bb)
				{
					AcademicyearBean db1=null;
					Connection cn=null;
					List<AcademicyearBean> al=new ArrayList<AcademicyearBean>();
					ResultSet rs=null;
					PreparedStatement s=null;
					PreparedStatement s1=null;
				
					ResultSet rs1=null;
					try {
						cn=new DbCon().getconnection();
						cn.setAutoCommit(false);
												
						s = cn.prepareStatement("select acadid,academicyear,depcode from academicyear where acadid=?");
						s.setString(1, bb.getAcadid());
						rs = s.executeQuery();
						cn.commit();
						while(rs.next())
						{
							bb=new AcademicyearBean();
							db1=new AcademicyearBean();
							bb.setDepcode(rs.getString("depcode"));
							//s1=cn.prepareStatement("select empcode from employee where empid=(select max(empid) FROM employee) and empcode like ?"); 
							//CAST(REPLACE(empcode, 'LAMO', '') AS UNSIGNED) DESC
						
							s1=cn.prepareStatement("select empcode from employee where empcode like ? order by empid desc limit 1");
							String empcode=bb.getDepcode();
							//System.out.println("value1=:"+empcode);
							s1.setString(1, empcode+"%");
							rs1=s1.executeQuery();
							
							if (!rs1.isBeforeFirst() ) {    
							    //System.out.println("No data"); 
							    int intvalue=1;
							    String empvalueinc=empcode+intvalue;
							    db1.setDepcode(empvalueinc);
							}
							else
							{
							
							while(rs1.next())
							{
								
								db1.setDepcode(rs1.getString("empcode"));
								//System.out.println("emp code"+db1.getDepcode());
								String emp=db1.getDepcode();
								String[] part=emp.split("(?<=\\D)(?=\\d)");
								
								String empchar=part[0];
								//System.out.println("part 0"+empchar);
								int getvalue=Integer.parseInt(part[1]);
								//System.out.println("part 1"+getvalue);
								int invalue=getvalue+1;
								//System.out.println(empchar+invalue);
							String finalempcode=empchar+invalue;
							
							db1.setDepcode(finalempcode);
							
							
							
							//bb.setDepcode(depcode);
								
							}
							
						}
							al.add(db1);
						}
					}
					
					catch (SQLException e) {
					
						e.printStackTrace();
						System.out.println(e+" Error");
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
				}*/
				
				
				public int getActiveDepartmentCount(AcademicyearBean tb)
				{
					int i = 0;
					String statusname=tb.getStatus();
					Connection cd=null;
					ResultSet rs2=null;
					PreparedStatement ps2=null;
					try {
								 cd=new DbCon().getconnection();
								 ps2=cd.prepareStatement("select count(*) from academicyear where status=?");
									ps2.setString(1, statusname);
									 rs2=ps2.executeQuery();
									while(rs2.next())
									{
										i=Integer.parseInt(rs2.getString(1));
									}
					} catch (SQLException e) {
									e.printStackTrace();
					}
					finally{
						try {
						DbCon dc=new DbCon();
						 dc.closeConnection(cd);
						 cd.close();
						 ps2.close();
						 rs2.close();
						  }
						catch (SQLException e)
						 {
						System.out.println(e);	 
						 }
						 }
					return i;
				}
}
