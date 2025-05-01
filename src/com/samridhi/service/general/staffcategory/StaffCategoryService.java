package com.samridhi.service.general.staffcategory;

import java.util.List;


import com.samridhi.bean.general.staffcategory.StaffCategoryBean;
import com.samridhi.dao.general.staffcategory.StaffCategoryDao;

public class StaffCategoryService {
	StaffCategoryDao bd;
public StaffCategoryService(){
	bd=new StaffCategoryDao();
	
}
public StaffCategoryBean createNewStaffCategory(StaffCategoryBean bb)
{
	StaffCategoryBean bbean=null;
	/*System.out.println("Department available: "+!isVillnameAvailable(bb.getVillagename()));*/
	if(!isStaffCategoryAvailable(bb.getStaffcategory()))
	{
		
		bbean=bd.create(bb);
		/*System.out.println("service Exit");*/
	}
return bbean;
}
public boolean isStaffCategoryAvailable(String categoryname)
{
	/*System.out.println("service entry");*/
	StaffCategoryBean b = null;
	try {
		b = bd.get(categoryname);
	} catch (Exception e) {
		e.printStackTrace();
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
//get all Brand list
public List<StaffCategoryBean> getStaffCategoryList()
{
	StaffCategoryBean sb=new StaffCategoryBean();
	
	StaffCategoryDao sd= new StaffCategoryDao();
	
	return sd.getStaffcategoryList(sb);
			
}
public List<StaffCategoryBean> getActiveStaffCategoryList(String acstatus)
{
	StaffCategoryBean sb=new StaffCategoryBean();
	sb.setStatus(acstatus);
	StaffCategoryDao sd= new StaffCategoryDao();
	
	return sd.getStatusBasedstaffcategoryNameList(sb);
			
}

public List<StaffCategoryBean> getStaffcategoryDetail(String stcatid)
{
	StaffCategoryBean sb=new StaffCategoryBean();
	sb.setStcatid(stcatid);
	StaffCategoryDao cd= new StaffCategoryDao();
	return cd.getStaffcategoryDetail(sb);
			
}

public StaffCategoryBean updatestaffcategoryName(StaffCategoryBean bb) {
	StaffCategoryBean sbean=new StaffCategoryBean();
	sbean=bd.updatestaffcategoryName(bb);
	return sbean;
}
//Delete Department Details
public StaffCategoryBean deleteStaffCategory(StaffCategoryBean bbean)
{
	StaffCategoryBean bb=new StaffCategoryBean();
	String ss=null;
	 ss=bbean.getStcatid();
	 /*System.out.println("service Message: "+ss);*/
	 String[] arr = new String[99000];
	 if(ss!=null){
		 arr = ss.split(",");
	 }
	 	 for(int i=0;i<arr.length;i++){
		 bb.setStcatid(arr[i]);
		  bb=bd.deletestaffcategoryName(bb);
		 }
	
	return bb;
}

public int getActivestaffcategoryNameCount(String statusname)
{
	StaffCategoryBean bcb=new StaffCategoryBean();
	bcb.setStatus(statusname);
	StaffCategoryDao dd=new StaffCategoryDao();
return dd.getActivestaffcategoryNameCount(bcb);	
}
}

