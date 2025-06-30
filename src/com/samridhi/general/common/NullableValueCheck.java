package com.samridhi.general.common;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.Optional;

public class NullableValueCheck {
	static String optionvalue="";
	
public static String getOptionalStringOrDefaultNotGiven(ResultSet rs, String columnName)  {

	try {
    	optionvalue= Optional.ofNullable(rs.getString(columnName)).orElse("Not given");
	} catch (SQLException e) {
		
		System.err.print(e);
		
	}
	return optionvalue;
}
private static String getOptionalString(ResultSet rs, String columnName, String defaultValue)  {
    try {
    	optionvalue= Optional.ofNullable(rs.getString(columnName)).orElse(defaultValue);
	} catch (SQLException e) {
		// TODO Auto-generated catch block
		e.printStackTrace();
	}
return optionvalue;
}

}