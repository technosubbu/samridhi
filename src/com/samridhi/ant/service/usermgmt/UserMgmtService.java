package com.samridhi.ant.service.usermgmt;

import java.util.List;

import org.apache.log4j.Logger;

import com.samridhi.ant.bean.usrmgmt.UsrMgmtBean;
//import com.samridhi.ant.dao.mailfeature.EmailFeature;
import com.samridhi.ant.dao.usrmgmt.UsrMgmtDao;

public class UserMgmtService {
	UsrMgmtDao bd;
	//EmailFeature ef;
	private static final Logger log = Logger.getLogger(UserMgmtService.class);
public UserMgmtService(){
	bd=new UsrMgmtDao();
	//ef=new EmailFeature();
	}
public UsrMgmtBean createNewUser(UsrMgmtBean bb)
{
	UsrMgmtBean bbean=null;
	UsrMgmtBean mbean= null;
	UsrMgmtBean mb=null;
	if(!isUserAvailable(bb.getUsername()))
	{
		bbean=bd.create(bb);
		mbean= new UsrMgmtBean();
bb.getMailaddress();
bb.getUsername();
bb.getPassword();
bb.getDummessage();
//mbean=ef.sendSimpleEmail(bb);
String reply=mbean.getReplymessage();
/*System.out.println("con message "+reply+" con message service");*/
mb=new UsrMgmtBean();
/*if(reply.contains("Invalid URL"))
{
	System.out.println("This is reply "+reply +"This is reply message");
status="Invalid URL";
	}
else
{
status="success";
}*/
mb.setReplymessage(reply);
}
	return mb;
}
public boolean isUserAvailable(String username)
{
	UsrMgmtBean b = null;
	try {
		b = bd.get(username);
	} catch (Exception e) {
		log.error(e);
	}
	
	if(b!=null)
	{
		return true;	
	}
	else
	{
		return false;
	}
	}
/*public List<UsrMgmtBean> getAllUserList()
{
	UsrMgmtBean sb=new UsrMgmtBean();
	UsrMgmtDao sd= new UsrMgmtDao();
	return sd.getAllUserList(sb);
}*/
/*public UsrMgmtBean deleteUser(UsrMgmtBean bbean)
{
	UsrMgmtBean bb=new UsrMgmtBean();
	String ss=null;
	 ss=bbean.getUserid();
	 System.out.println("service Message: "+ss);
	 String[] arr = new String[99000];
	 if(ss!=null){
		 arr = ss.split(",");
	 }
	 	 for(int i=0;i<arr.length;i++){
		 bb.setUserid(arr[i]);
		  bb=bd.deleteUser(bb);
		 }
	
	return bb;
			
}*/
/*public List<UsrMgmtBean> getForgotUserDetails(String resetcode)
{
	UsrMgmtBean sb=new UsrMgmtBean();
	sb.setPassword(resetcode);
	UsrMgmtDao cd= new UsrMgmtDao();
	return cd.getForgotUserDetails(sb);
}*/

/*public UsrMgmtBean EmailtoUser(UsrMgmtBean bb)
{
	UsrMgmtBean bbean=null;
	UsrMgmtBean mbean= null;
	UsrMgmtBean mb=null;
	if(isUserValueAvailable(bb.getUsername()))
	{
		//bbean=bd.create(bb);
		mbean= new UsrMgmtBean();
		bb.getName();
bb.getMailaddress();
bb.getUsername();
bb.getPassword();
mbean=ef.sendForgotEmail(bb);
String reply=mbean.getReplymessage();
System.out.println("con message "+reply+" con message service");
mb=new UsrMgmtBean();
if(reply.contains("Invalid URL"))
{
	System.out.println("This is reply "+reply +"This is reply message");
status="Invalid URL";
	}
else
{
status="success";
}
mb.setReplymessage(reply);
}
	return mb;
}*/

public boolean isUserValueAvailable(String username)
{
	UsrMgmtBean b = null;
	try {
		b = bd.get(username);
	} catch (Exception e) {
		log.error(e);
	}
	
	if(b!=null)
	{
		return true;	
	}
	else
	{
		return false;
	}
	}

}