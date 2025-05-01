package com.samridhi.dao.general.villagename;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

import java.util.ArrayList;
import java.util.List;


import com.samridhi.bean.general.village.VillageNameBean;
import com.samridhi.dao.connection.DbCon;



public class VillageNameDao {
	//create=======================================
		public VillageNameBean create(VillageNameBean bb) 
			{

			Connection c = new DbCon().getconnection();
			PreparedStatement ps = null;
			VillageNameBean bbean=new VillageNameBean();
			

			try {
				ps = c.prepareStatement("insert into village(villid,villagename,description,status) values(?,?,?,?)");

				ps.setString(1, null);
				ps.setString(2, bb.getVillagename());
				ps.setString(3, bb.getDescription());
				ps.setString(4, bb.getStatus());
				ps.executeUpdate();
				
				bbean.setVillagename(bb.getVillagename());
				
				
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

		public VillageNameBean get(String yearcode) {
			Connection c=null;
			VillageNameBean bbean=null;
			PreparedStatement s=null;
			ResultSet rs=null;
			List<VillageNameBean>l=new ArrayList<VillageNameBean>();
			try{
				
				c=new DbCon().getconnection();
				c.setAutoCommit(false);
				s=c.prepareStatement("select distinct villagename, description from village where village=?");
			
				s.setString(1, yearcode);
				
				 rs=s.executeQuery();
				 c.commit();
				while(rs.next())
				{
					bbean=new VillageNameBean();
					bbean.setVillagename(rs.getString("villagename"));
					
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
				public List<VillageNameBean> getVillageNameList(VillageNameBean bb)
				{
					Connection cn=null;
					List<VillageNameBean> al=new ArrayList<VillageNameBean>();
					ResultSet rs=null;
					PreparedStatement s=null;
					try {
						cn=new DbCon().getconnection();
						cn.setAutoCommit(false);
						s = cn.prepareStatement("select villid,villagename,description,status from village");
					
						rs = s.executeQuery();
						cn.commit();
						while(rs.next())
						{
							bb=new VillageNameBean();
							bb.setVillid(rs.getString("villid"));
							bb.setVillagename(rs.getString("villagename"));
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
				
				public List<VillageNameBean> getStatusBasedVillageNameList(VillageNameBean bb)
				{
					Connection cn=null;
					List<VillageNameBean> al=new ArrayList<VillageNameBean>();
					ResultSet rs=null;
					PreparedStatement s=null;
					try {
						cn=new DbCon().getconnection();
						cn.setAutoCommit(false);
						s = cn.prepareStatement("select villid,villagename,description,status from village where status=?");
						s.setString(1, bb.getStatus());
						rs = s.executeQuery();
						cn.commit();
						while(rs.next())
						{
							bb=new VillageNameBean();
							bb.setVillid(rs.getString("villid"));
							bb.setVillagename(rs.getString("villagename"));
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
				
				public List<VillageNameBean> getVillageNameDetail(VillageNameBean bb) {
					List<VillageNameBean> list=null;
					VillageNameBean bbean=null;
					Connection c=null;
					PreparedStatement ps=null;
					ResultSet rs=null;
					try {
						list=new ArrayList<VillageNameBean>();
						bbean=new VillageNameBean();
						c=new DbCon().getconnection();
						c.setAutoCommit(false);
						ps=c.prepareStatement("select villid,villagename,description, status from village where villid=?");
						ps.setString(1, bb.getVillid());
						rs=ps.executeQuery();
						c.commit();
						while(rs.next())
						{
							bbean=new VillageNameBean();
							bbean.setVillid(rs.getString("villid"));
							bbean.setVillagename(rs.getString("villagename"));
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

				public VillageNameBean updateVillageName(VillageNameBean cb) {
					Connection c=null;
					PreparedStatement ps=null;
				
				VillageNameBean sbean=null;
				try {
					sbean=new VillageNameBean();
					c=new DbCon().getconnection();
					c.setAutoCommit(false);
					ps=c.prepareStatement("update village set villagename=?,description=?,status=? where villid=?");
					ps.setString(1, cb.getVillagename());
					ps.setString(2, cb.getDescription());
					ps.setString(3,cb.getStatus());
					ps.setString(4, cb.getVillid());
					
					ps.executeUpdate();
					c.commit();
					sbean.setVillid(cb.getVillid());
					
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
				
		
				public VillageNameBean deleteVillageName(VillageNameBean sb) {
					 
					Connection c=null;
					PreparedStatement ps=null;
					VillageNameBean sbean=null;
					String villid=sb.getVillid();
					try {
						sbean=new VillageNameBean();
						c=new DbCon().getconnection();
						c.setAutoCommit(false);
						ps=c.prepareStatement("delete from village where villid=?");
						ps.setString(1,villid);
						ps.executeUpdate();
						c.commit();
						sbean.setVillid(villid);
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
				
				/*public List<VillageNameBean> getEmpCodeIncre(VillageNameBean bb)
				{
					VillageNameBean db1=null;
					Connection cn=null;
					List<VillageNameBean> al=new ArrayList<VillageNameBean>();
					ResultSet rs=null;
					PreparedStatement s=null;
					PreparedStatement s1=null;
				
					ResultSet rs1=null;
					try {
						cn=new DbCon().getconnection();
						cn.setAutoCommit(false);
												
						s = cn.prepareStatement("select villid,village,depcode from village where villid=?");
						s.setString(1, bb.getVillid());
						rs = s.executeQuery();
						cn.commit();
						while(rs.next())
						{
							bb=new VillageNameBean();
							db1=new VillageNameBean();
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
				
				
				public int getActiveVillageNameCount(VillageNameBean tb)
				{
					int i = 0;
					String statusname=tb.getStatus();
					Connection cd=null;
					ResultSet rs2=null;
					PreparedStatement ps2=null;
					try {
								 cd=new DbCon().getconnection();
								 ps2=cd.prepareStatement("select count(*) from village where status=?");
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
