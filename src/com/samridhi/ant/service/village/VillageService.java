package com.samridhi.ant.service.village;

import java.util.List;


import com.samridhi.ant.bean.village.VillageBean;
import com.samridhi.ant.dao.village.VillageDao;

public class VillageService {
	VillageDao bd;
public VillageService(){
	bd=new VillageDao();
	
}
public VillageBean createNewDepartment(VillageBean bb)
{
	VillageBean bbean=null;
	/*System.out.println("Department available: "+!isVillnameAvailable(bb.getVillagename()));*/
	if(!isVillnameAvailable(bb.getVillagename()))
	{
		
		bbean=bd.create(bb);
		/*System.out.println("service Exit");*/
	}
return bbean;
}
public boolean isVillnameAvailable(String villname)
{
	/*System.out.println("service entry");*/
	VillageBean b = null;
	try {
		b = bd.get(villname);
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
public List<VillageBean> getVillagenameList()
{
	VillageBean sb=new VillageBean();
	
	VillageDao sd= new VillageDao();
	
	return sd.getAllVillageNameList(sb);
			
}
public List<VillageBean> getActiveVillageList(String acstatus)
{
	VillageBean sb=new VillageBean();
	sb.setStatus(acstatus);
	VillageDao sd= new VillageDao();
	
	return sd.getActiveVillageList(sb);
			
}

public List<VillageBean> getVillageDetail(String villid)

{
	VillageBean sb=new VillageBean();
	sb.setVillid(villid);
	VillageDao cd= new VillageDao();
	return cd.getVillageDetail(sb);
			
}


public VillageBean UpdateVillageDetails(VillageBean bb) {
	VillageBean sbean=new VillageBean();
	sbean=bd.UpdateVillage(bb);
	return sbean;
}
//Delete Department Details
public VillageBean deleteVillage(VillageBean bbean)
{
	VillageBean bb=new VillageBean();
	String ss=null;
	 ss=bbean.getVillid();
	 /*System.out.println("service Message: "+ss);*/
	 String[] arr = new String[99000];
	 if(ss!=null){
		 arr = ss.split(",");
	 }
	 	 for(int i=0;i<arr.length;i++){
		 bb.setVillid(arr[i]);
		  bb=bd.deleteVillage(bb);
		 }
	
	return bb;
			
}
public int getActiveVillageCount(String statusname)
{
	VillageBean bcb=new VillageBean();
	bcb.setStatus(statusname);
	VillageDao dd=new VillageDao();
return dd.getActiveDepartmentCount(bcb);	
}
public VillageBean updateQueryforTable(VillageBean bb) {
	VillageBean sbean=new VillageBean();
	sbean=bd.updateQueryforTable(bb);
	return sbean;
}

public VillageBean updateQueryforUpdation(VillageBean bb) {
	VillageBean sbean=new VillageBean();
	sbean=bd.updateQueryforUpdation(bb);
	return sbean;
}
}

