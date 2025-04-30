package com.samridhi.service.usermgmt;


import com.samridhi.dao.checkconnection.LoginDao;
import com.samridhi.dao.authentication.AuthTableDao;
import com.samridhi.bean.authentication.AuthTable;
import com.samridhi.bean.usrmgmt.LoginBean;

public class UserMgmt {
	AuthTableDao atd;
public UserMgmt(){
	atd=new AuthTableDao();
	
}
	
public AuthTable getAuthList()
{
	AuthTable sb=new AuthTable();
	//AuthTable sb1=null;
	/*System.out.println("User Management getAuthlist Method");*/
	AuthTableDao sd= new AuthTableDao();
	/*System.out.println("get auth list service "+sd.getLastAuthId(sb));*/
	return sb=sd.getLastAuthId(sb);
	}	



public AuthTable createNewAuthentication(AuthTable bb)
	{
		AuthTable bbean=null;
		/*System.out.println("Date available: "+!isDateAvailable(bb.getDatevalue()));*/
		if(!isDateAvailable(bb.getDatevalue()))
		{
			/*System.out.println("Date Value "+bb.getDatevalue());*/
			bbean=atd.create(bb);
		String datevalue=bbean.getDatevalue();
		bbean.setDatevalue(datevalue);
			/*System.out.println("service Exit");*/
		}
	return bbean;
	}
	public boolean isDateAvailable(String datevalue)
	{
		/*System.out.println("service entry");*/
		AuthTable b = null;
		try {
			b = atd.getDateDB(datevalue);
		} catch (Exception e) {
			e.printStackTrace();
		}
		
		if(b!=null)
		{
			return true;	
		}
		else
		{
			return false;// already exist
		}
		}
	
	
	
	public LoginBean getUserDetail(LoginBean lb)
	{
		//LoginBean lb1=new LoginBean();	
		String uname=lb.getUsername();
		String password=lb.getPassword();
		String type=lb.getType();
		System.out.println(uname+" service" +password+ " layer, "+type);
		LoginDao ld=new LoginDao();
		/*	//lb.getRole();
			//lb.getDepartment();
						
			
			
			lb1=ld.logcheck(uname,password);
			
			String role=lb1.getRole();
			String user=lb1.getUsername();
			
			
			lb1.setUsername(user);
			lb1.setRole(role);
			
			System.out.println("This is login dao "+ld.logcheck(uname,password));
			System.out.println("user managemetn page "+role+user);*/
			//return lb1;
			return ld.logcheck(uname,password,type);	
	}
	
}
