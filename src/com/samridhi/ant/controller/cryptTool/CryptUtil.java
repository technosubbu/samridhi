package com.samridhi.ant.controller.cryptTool;

import java.io.UnsupportedEncodingException;
import java.util.Base64;
import org.apache.log4j.Logger;
public class CryptUtil {
	final static Logger log = Logger.getLogger(CryptUtil.class);
public static String encode(String value)
{
	Base64.Encoder e=Base64.getEncoder();
	try {
		return e.encodeToString(value.getBytes("utf-8"));
	} catch (UnsupportedEncodingException e1) {
		log.info(e1);
		log.error(e1.getMessage());
		e1.printStackTrace();
	}
	return value;
}

public static String dncode(String encrypted)
{
	byte[] b=Base64.getDecoder().decode(encrypted);
	try {
		return new String(b,"utf-8");
	} catch (UnsupportedEncodingException e) {
		log.info(e);
		log.error(e.getMessage());
		e.printStackTrace();
	}
	return encrypted;
}
/*public static void main(String[] args)
{
System.out.println(encode("admin"));	
}*/
}
