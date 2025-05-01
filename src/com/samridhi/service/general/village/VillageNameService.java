package com.samridhi.service.general.village;

import java.util.List;


import com.samridhi.bean.general.village.VillageNameBean;
import com.samridhi.dao.general.villagename.VillageNameDao;

public class VillageNameService {
	VillageNameDao bd;
public VillageNameService(){
	bd=new VillageNameDao();
	
}
public VillageNameBean createNewVillageName(VillageNameBean bb)
{
	VillageNameBean bbean=null;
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
	VillageNameBean b = null;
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
public List<VillageNameBean> getVillagenameList()
{
	VillageNameBean sb=new VillageNameBean();
	
	VillageNameDao sd= new VillageNameDao();
	
	return sd.getVillageNameList(sb);
			
}
public List<VillageNameBean> getActiveVillageList(String acstatus)
{
	VillageNameBean sb=new VillageNameBean();
	sb.setStatus(acstatus);
	VillageNameDao sd= new VillageNameDao();
	
	return sd.getStatusBasedVillageNameList(sb);
			
}

public List<VillageNameBean> getVillageDetail(String villid)

{
	VillageNameBean sb=new VillageNameBean();
	sb.setVillid(villid);
	VillageNameDao cd= new VillageNameDao();
	return cd.getVillageNameDetail(sb);
			
}


public VillageNameBean updateVillageName(VillageNameBean bb) {
	VillageNameBean sbean=new VillageNameBean();
	sbean=bd.updateVillageName(bb);
	return sbean;
}
//Delete Department Details
public VillageNameBean deleteVillageName(VillageNameBean bbean)
{
	VillageNameBean bb=new VillageNameBean();
	String ss=null;
	 ss=bbean.getVillid();
	 /*System.out.println("service Message: "+ss);*/
	 String[] arr = new String[99000];
	 if(ss!=null){
		 arr = ss.split(",");
	 }
	 	 for(int i=0;i<arr.length;i++){
		 bb.setVillid(arr[i]);
		  bb=bd.deleteVillageName(bb);
		 }
	
	return bb;
			
}
public int getActiveVillageCount(String statusname)
{
	VillageNameBean bcb=new VillageNameBean();
	bcb.setStatus(statusname);
	VillageNameDao dd=new VillageNameDao();
return dd.getActiveVillageNameCount(bcb);	
}
}

