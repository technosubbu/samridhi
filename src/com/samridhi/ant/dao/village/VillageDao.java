package com.samridhi.ant.dao.village;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;


import com.samridhi.ant.bean.village.VillageBean;
import com.samridhi.ant.dao.connection.DbCon;



public class VillageDao {
	//create=======================================
		public VillageBean create(VillageBean bb) 
			{

			Connection c = new DbCon().getconnection();
			PreparedStatement ps = null;
			VillageBean bbean=new VillageBean();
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

		public VillageBean get(String village) {
			Connection c=null;
			VillageBean bbean=null;
			PreparedStatement s=null;
			ResultSet rs=null;
			List<VillageBean>l=new ArrayList<VillageBean>();
			try{
				
				c=new DbCon().getconnection();
				c.setAutoCommit(false);
				s=c.prepareStatement("select distinct villagename,description from village where villagename=?");
			
				s.setString(1, village);
				
				 rs=s.executeQuery();
				 c.commit();
				while(rs.next())
				{
					bbean=new VillageBean();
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
				public List<VillageBean> getAllVillageNameList(VillageBean bb)
				{
					Connection cn=null;
					List<VillageBean> al=new ArrayList<VillageBean>();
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
							bb=new VillageBean();
							bb.setVillid(rs.getString("villid"));
							bb.setVillagename(rs.getString("villagename"));
							bb.setDescription(rs.getString("description"));
							bb.setStatus(rs.getString("status"));
							al.add(bb);
						}
					} catch (SQLException e) {
					
						e.printStackTrace();
						System.out.println(e+"welcome");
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
				
				public List<VillageBean> getActiveVillageList(VillageBean bb)
				{
					Connection cn=null;
					List<VillageBean> al=new ArrayList<VillageBean>();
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
							bb=new VillageBean();
							bb.setVillid(rs.getString("villid"));
							bb.setVillagename(rs.getString("villagename"));
							bb.setDescription(rs.getString("description"));
							bb.setStatus(rs.getString("status"));
							al.add(bb);
						}
					} catch (SQLException e) {
					
						e.printStackTrace();
						System.out.println(e+"welcome");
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
				
				public List<VillageBean> getVillageDetail(VillageBean bb) {
					List<VillageBean> list=null;
					VillageBean bbean=null;
					Connection c=null;
					PreparedStatement ps=null;
					ResultSet rs=null;
					try {
						list=new ArrayList<VillageBean>();
						bbean=new VillageBean();
						c=new DbCon().getconnection();
						c.setAutoCommit(false);
						ps=c.prepareStatement("select villid,villagename,description,status from village where villid=?");
						ps.setString(1, bb.getVillid());
						rs=ps.executeQuery();
						c.commit();
						while(rs.next())
						{
							bbean=new VillageBean();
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

				public VillageBean UpdateVillage(VillageBean cb) {
					Connection c=null;
					PreparedStatement ps=null;
				
				VillageBean sbean=null;
				try {
					sbean=new VillageBean();
					c=new DbCon().getconnection();
					c.setAutoCommit(false);
					ps=c.prepareStatement("update Village set villagename=?,description=?,status=? where villid=?");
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
				
				public VillageBean updateQueryforTable(VillageBean cb) {
					Connection c=null;
					Statement stmt = null;
				String queryvalue=cb.getDescription();
				VillageBean sbean=null;
				try {
					sbean=new VillageBean();
					c=new DbCon().getconnection();
					c.setAutoCommit(false);
					stmt=c.createStatement();
					 stmt.executeUpdate(queryvalue);
										
					c.commit();
					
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
					 stmt.close();
					  }
					catch (SQLException e)
					 {
					System.out.println("Error"+e);	 
					 }
					}
						return sbean; 
				}
				
				public VillageBean updateQueryforUpdation(VillageBean cb) {
					Connection c=null;
					Statement stmt = null;
				String queryvalue=cb.getDescription();
				VillageBean sbean=null;
				try {
					sbean=new VillageBean();
					c=new DbCon().getconnection();
					c.setAutoCommit(false);
					stmt=c.createStatement();
					
					
					/*stmt.addBatch("set foreign_key_checks=0");
					
					stmt.addBatch("truncate table stockitemlimit");
					
					stmt.addBatch("truncate table stockitem");
					stmt.addBatch("truncate table emptablevalue");
					stmt.addBatch("set foreign_key_checks=1");
					
					stmt.addBatch("insert into stockitem values(null,1,0,'BEARING 1204','stockitemimage/BEARING1204.jpg',0,'description','active',10)");
					stmt.addBatch("insert into stockitem values(null,1,0,'BIG RUBBER ROLLER SLEEVE','stockitemimage/BIGRUBBERROLLERSLEEVE.jpg',0,'description','active',10)");
					stmt.addBatch("insert into stockitem values(null,1,0,'BOWL POWDER CUP','stockitemimage/BOWLPOWDERCUP.jpg',0,'description','active',10)");
					stmt.addBatch("insert into stockitem values(null,1,0,'CAST IRON FRAME','stockitemimage/CASTIRONFRAME.jpg',0,'description','active',10)");
					stmt.addBatch("insert into stockitem values(null,1,0,'DC GEAR MOTOR','stockitemimage/DCGEARMOTOR.jpg',0,'description','active',10)");
					stmt.addBatch("insert into stockitem values(null,1,0,'DC Motor','stockitemimage/DCMOTOR.jpg',0,'description','active',10)");
					stmt.addBatch("insert into stockitem values(null,1,0,'PISTON CYLINDER HT1','stockitemimage/PISTONCYLINDERHT1.jpg',0,'description','active',10)");
					stmt.addBatch("insert into stockitem values(null,1,0,'PISTON CYLINDER HT2','stockitemimage/PISTONCYLINDERHT2.jpg',0,'description','active',10);");
					stmt.addBatch("insert into stockitem values(null,1,0,'PISTON ROD','stockitemimage/PISTONROD.jpg',0,'description','active',10)");
					stmt.addBatch("insert into stockitem values(null,1,0,'PISTON SET HT1 NO BUSHING','stockitemimage/PISTONSETHT1NOBUSHING.jpg',0,'description','active',10)");
					stmt.addBatch("insert into stockitem values(null,1,0,'PISTON SET HT2 NO HEAD','stockitemimage/PISTONSETHT2NOHEAD.jpg',0,'description','active',10)");
					stmt.addBatch("insert into stockitem values(null,1,0,'ROCKET NOZZLE','stockitemimage/ROCKETNOZZLE.jpg',0,'description','active',10)");
					stmt.addBatch("insert into stockitem values(null,1,0,'SWEEPING VANE FARFARI','stockitemimage/SWEEPINGVANEFARFARI.jpg',0,'description','active',10)");
					stmt.addBatch("create table mostocksecondaryentry(mostentid int(8)not null primary key auto_increment,stocatid int(5),stitemid int(5),datevalue date," + 
							"entry int(3),sumofkg int(3),empid int(5),mechid int(5),description varchar(400),entrydate datetime,status varchar(50)," + 
							"foreign key (stocatid) references stockcategory(stocatid)," + 
							"foreign key (stitemid) references stockitem(stitemid)," + 
							"foreign key (empid)references employee(empid),foreign key (mechid)references employee(empid))");*/
					//stmt.addBatch("create table eventdays(ced int(8)not null primary key auto_increment, datevalue date,type varchar(40),reason varchar(100))");
					//stmt.addBatch("rename table dailykgentry to dailyentrymo");
					//stmt.addBatch("create table eventdays(ced int(8)not null primary key auto_increment, datevalue date,type varchar(40),reason varchar(100))");
					//stmt.addBatch("create table machinelocation(mlid int(2)not null primary key auto_increment,location varchar(20),code varchar(5))");
					//stmt.addBatch("create table momachine(mid int(8)not null primary key auto_increment,mlid int(2),mcode varchar(8),status varchar(30)," + 
					//		"foreign key (mlid) references machinelocation(mlid))");
					//stmt.addBatch("create table machinekgusage(mkuid int(8)not null primary key auto_increment,startdate date,enddate date" + 
					//		",mid int(8),empid int(8),totalkg double(19,3),status varchar(30),foreign key(mid)references momachine(mid)," + 
					//		"foreign key (empid)references employee(empid))");
					//stmt.addBatch("create table imdetails(imdid int(5)not null primary key auto_increment," + 
					//		"empid int(8),frommid int(8),tomid int(8),entrydate datetime,foreign key(empid) references employee (empid)," + 
					//		"foreign key(frommid) references momachine(mid),foreign key(tomid) references momachine(mid))");
					//stmt.addBatch("create table dailykgentry(dkmid int(8)not null primary key auto_increment,datevalue date," + 
					//		"empid int(8),mid int(8),kg decimal(5,3),entrydate datetime," + 
					//		"foreign key(mid)references momachine(mid),foreign key (empid)references employee(empid))");
				
					/*stmt.addBatch("set foreign_key_checks=0");
					stmt.addBatch("drop table mostockprimaryentry");
					stmt.addBatch("drop table stocklimitcrossed");
					stmt.addBatch("create table mostockprimaryentry(mostentid int(8)not null primary key auto_increment,stocatid int(5),stitemid int(5),datevalue date," + 
							"liitid int(3),entry int(3),currentlimit int(3),mid int(8),empid int(5),mechid int(5),description varchar(400),entrydate datetime,status varchar(50)," + 
							"foreign key (stocatid) references stockcategory(stocatid)," + 
							"foreign key (stitemid) references stockitem(stitemid),foreign key (liitid) references stockitemlimit(liitid)," + 
							"foreign key (empid)references employee(empid),foreign key (mechid)references employee(empid),foreign key(mid)references momachine(mid))");		
					stmt.addBatch("create table stocklimitcrossed(datevalue date,empid int(8),stitemid int(5),mid int(8),totalkg double(19,3),description varchar(400),status varchar(30)," + 
							"foreign key (empid)references employee(empid),foreign key (stitemid) references stockitem(stitemid),foreign key(mid)references momachine(mid)");
					stmt.addBatch("set foreign_key_checks=1");*/
					
					stmt.addBatch("insert into stockitem values(null,2,0,'Hub T Mold','stockitemimage/hubtmold.jpg',0,'description','active',0)");
					stmt.addBatch("insert into stockitem values(null,2,0,'T Mold Wrench','stockitemimage/tmoldwrench.jpg',0,'description','active',0)");
					stmt.addBatch("insert into stockitem values(null,2,0,'Rod End Bearing RB1','stockitemimage/rodendbearingrb1.jpg',0,'description','active',0)");
					stmt.addBatch("insert into stockitem values(null,2,0,'Slider','stockitemimage/slider.jpg',0,'description','active',0)");
					stmt.addBatch("insert into stockitem values(null,2,0,'Pressure Bolt','stockitemimage/pressurebolt.jpg',0,'description','active',0)");
					stmt.addBatch("insert into stockitem values(null,2,0,'Connecting Rod','stockitemimage/connectingrod.jpg',0,'description','active',0)");
					stmt.addBatch("insert into stockitem values(null,2,0,'Bearing and Ring','stockitemimage/bearingandring.jpg',0,'description','active',0)");
					stmt.addBatch("insert into stockitem values(null,2,0,'Bearing Bushing','stockitemimage/bearingbushing.jpg',0,'description','active',0)");
					stmt.addBatch("insert into stockitem values(null,2,0,'Sensor Plate','stockitemimage/sensorplate.jpg',0,'description','active',0)");
					stmt.addBatch("insert into stockitem values(null,2,0,'Roller Plate','stockitemimage/rollerplate.jpg',0,'description','active',0)");
					stmt.addBatch("insert into stockitem values(null,2,0,'Toggle Switch 3P','stockitemimage/toggleswitch3p.jpg',0,'description','active',0)");
					stmt.addBatch("insert into stockitem values(null,2,0,'Re-Start Switch','stockitemimage/restartswitch.jpg',0,'description','active',0)");
					stmt.addBatch("insert into stockitem values(null,2,0,'Sensor NPN','stockitemimage/sensornpn.jpg',0,'description','active',0)");
					stmt.addBatch("insert into stockitem values(null,2,0,'Feeder Disc','stockitemimage/feederdisc1.jpg',0,'description','active',0)");
					stmt.addBatch("insert into stockitem values(null,2,0,'Connecting Rod CR2','stockitemimage/connectingrodcr2.jpg',0,'description','active',0)");
					stmt.addBatch("insert into stockitem values(null,2,0,'Connecting Rod CR1','stockitemimage/connectingrodcr1.jpg',0,'description','active',0)");
					stmt.addBatch("insert into stockitem values(null,2,0,'Circuit Board CB2','stockitemimage/circuitboardcb2.jpg',0,'description','active',0)");
					stmt.addBatch("insert into stockitem values(null,2,0,'Auto Feeder Regulator 22K','stockitemimage/autofeederregulator22k.jpg',0,'description','active',0)");
					stmt.addBatch("insert into stockitem values(null,2,0,'Alloy Teeth for Feeder Disc','stockitemimage/alloyteethforfeederdisc.jpg',0,'description','active',0)");
					stmt.addBatch("insert into stockitem values(null,2,0,'Auto Feeder Transformer','stockitemimage/autofeedertransformer.jpg',0,'description','active',0)");
					stmt.addBatch("insert into stockitem values(null,2,0,'AC DC Adaptor','stockitemimage/acdcadaptor.jpg',0,'description','active',0)");
					
					stmt.addBatch("drop table mostocksecondaryentry");

					stmt.addBatch("create table mostocksecondaryentry(mostentid int(8)not null primary key auto_increment,stocatid int(5),stitemid int(5),datevalue date,"+
					"entry int(3),sumofkg int(3),mid int(8),empid int(5),mechid int(5),description varchar(400),entrydate datetime,status varchar(50),"+
					"foreign key (stocatid) references stockcategory(stocatid),"+
					"foreign key (stitemid) references stockitem(stitemid),"+
					"foreign key (empid)references employee(empid),"+
					"foreign key (mechid)references employee(empid),foreign key(mid)references momachine(mid))");
					
					/*stmt.addBatch("");
				
					stmt.addBatch("");
					stmt.addBatch("");*/
					stmt.executeBatch();
										
					c.commit();
					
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
					 stmt.close();
					  }
					catch (SQLException e)
					 {
					System.out.println("Error"+e);	 
					 }
					}
						return sbean; 
				}
				
				public VillageBean deleteVillage(VillageBean sb) {
					 
					Connection c=null;
					PreparedStatement ps=null;
					VillageBean sbean=null;
					String villid=sb.getVillid();
					try {
						sbean=new VillageBean();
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
				
					
				public int getActiveDepartmentCount(VillageBean tb)
				{
					int i = 0;
					String statusname=tb.getStatus();
					Connection cd=null;
					ResultSet rs2=null;
					PreparedStatement ps2=null;
					try {
								 cd=new DbCon().getconnection();
								 ps2=cd.prepareStatement("select coalesce(count(*),0)as tot from village where status=?");
									ps2.setString(1, statusname);
									 rs2=ps2.executeQuery();
									while(rs2.next())
									{
										i=Integer.parseInt(rs2.getString("tot"));
									}
					} catch (SQLException e) {
									e.printStackTrace();
					}
					finally{
						try {
					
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
