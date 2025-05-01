package com.samridhi.dao.general.staffcategory;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

import java.util.ArrayList;
import java.util.List;


import com.samridhi.bean.general.staffcategory.StaffCategoryBean;
import com.samridhi.dao.connection.DbCon;



public class StaffCategoryDao {
	//create=======================================
		public StaffCategoryBean create(StaffCategoryBean bb) 
			{

			Connection c = new DbCon().getconnection();
			PreparedStatement ps = null;
			StaffCategoryBean bbean=new StaffCategoryBean();
			

			try {
				ps = c.prepareStatement("insert into staffcategory(stcatid,category,description,status) values(?,?,?,?)");

				ps.setString(1, null);
				ps.setString(2, bb.getStaffcategory());
				ps.setString(3, bb.getDescription());
				ps.setString(4, bb.getStatus());
				ps.executeUpdate();
				
				bbean.setStaffcategory(bb.getStaffcategory());
				
				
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

		public StaffCategoryBean get(String yearcode) {
			Connection c=null;
			StaffCategoryBean bbean=null;
			PreparedStatement s=null;
			ResultSet rs=null;
			List<StaffCategoryBean>l=new ArrayList<StaffCategoryBean>();
			try{
				
				c=new DbCon().getconnection();
				c.setAutoCommit(false);
				s=c.prepareStatement("select distinct category, description from staffcategory where category=?");
			
				s.setString(1, yearcode);
				
				 rs=s.executeQuery();
				 c.commit();
				while(rs.next())
				{
					bbean=new StaffCategoryBean();
					bbean.setStaffcategory(rs.getString("category"));
					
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
				public List<StaffCategoryBean> getStaffcategoryList(StaffCategoryBean bb)
				{
					Connection cn=null;
					List<StaffCategoryBean> al=new ArrayList<StaffCategoryBean>();
					ResultSet rs=null;
					PreparedStatement s=null;
					try {
						cn=new DbCon().getconnection();
						cn.setAutoCommit(false);
						s = cn.prepareStatement("select stcatid,category,description,status from staffcategory");
					
						rs = s.executeQuery();
						cn.commit();
						while(rs.next())
						{
							bb=new StaffCategoryBean();
							bb.setStcatid(rs.getString("stcatid"));
							bb.setStaffcategory(rs.getString("category"));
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
				
				public List<StaffCategoryBean> getStatusBasedstaffcategoryNameList(StaffCategoryBean bb)
				{
					Connection cn=null;
					List<StaffCategoryBean> al=new ArrayList<StaffCategoryBean>();
					ResultSet rs=null;
					PreparedStatement s=null;
					try {
						cn=new DbCon().getconnection();
						cn.setAutoCommit(false);
						s = cn.prepareStatement("select stcatid,category,description,status from staffcategory where status=?");
						s.setString(1, bb.getStatus());
						rs = s.executeQuery();
						cn.commit();
						while(rs.next())
						{
							bb=new StaffCategoryBean();
							bb.setStcatid(rs.getString("stcatid"));
							bb.setStaffcategory(rs.getString("category"));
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
				
				public List<StaffCategoryBean> getStaffcategoryDetail(StaffCategoryBean bb) {
					List<StaffCategoryBean> list=null;
					StaffCategoryBean bbean=null;
					Connection c=null;
					PreparedStatement ps=null;
					ResultSet rs=null;
					try {
						list=new ArrayList<StaffCategoryBean>();
						bbean=new StaffCategoryBean();
						c=new DbCon().getconnection();
						c.setAutoCommit(false);
						ps=c.prepareStatement("select stcatid,category,description, status from staffcategory where stcatid=?");
						ps.setString(1, bb.getStcatid());
						rs=ps.executeQuery();
						c.commit();
						while(rs.next())
						{
							bbean=new StaffCategoryBean();
							bbean.setStcatid(rs.getString("stcatid"));
							bbean.setStaffcategory(rs.getString("category"));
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

				public StaffCategoryBean updatestaffcategoryName(StaffCategoryBean cb) {
					Connection c=null;
					PreparedStatement ps=null;
				
				StaffCategoryBean sbean=null;
				try {
					sbean=new StaffCategoryBean();
					c=new DbCon().getconnection();
					c.setAutoCommit(false);
					ps=c.prepareStatement("update staffcategory set category=?,description=?,status=? where stcatid=?");
					ps.setString(1, cb.getStaffcategory());
					ps.setString(2, cb.getDescription());
					ps.setString(3,cb.getStatus());
					ps.setString(4, cb.getStcatid());
					
					ps.executeUpdate();
					c.commit();
					sbean.setStcatid(cb.getStcatid());
					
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
				
		
				public StaffCategoryBean deletestaffcategoryName(StaffCategoryBean sb) {
					 
					Connection c=null;
					PreparedStatement ps=null;
					StaffCategoryBean sbean=null;
					String stcatid=sb.getStcatid();
					try {
						sbean=new StaffCategoryBean();
						c=new DbCon().getconnection();
						c.setAutoCommit(false);
						ps=c.prepareStatement("delete from staffcategory where stcatid=?");
						ps.setString(1,stcatid);
						ps.executeUpdate();
						c.commit();
						sbean.setStcatid(stcatid);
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
				
				/*public List<StaffCategoryBean> getEmpCodeIncre(StaffCategoryBean bb)
				{
					StaffCategoryBean db1=null;
					Connection cn=null;
					List<StaffCategoryBean> al=new ArrayList<StaffCategoryBean>();
					ResultSet rs=null;
					PreparedStatement s=null;
					PreparedStatement s1=null;
				
					ResultSet rs1=null;
					try {
						cn=new DbCon().getconnection();
						cn.setAutoCommit(false);
												
						s = cn.prepareStatement("select stcatid,staffcategory,depcode from staffcategory where stcatid=?");
						s.setString(1, bb.getStcatid());
						rs = s.executeQuery();
						cn.commit();
						while(rs.next())
						{
							bb=new StaffCategoryBean();
							db1=new StaffCategoryBean();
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
				
				
				public int getActivestaffcategoryNameCount(StaffCategoryBean tb)
				{
					int i = 0;
					String statusname=tb.getStatus();
					Connection cd=null;
					ResultSet rs2=null;
					PreparedStatement ps2=null;
					try {
								 cd=new DbCon().getconnection();
								 ps2=cd.prepareStatement("select count(*) from staffcategory where status=?");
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
