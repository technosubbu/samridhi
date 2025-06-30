package com.samridhi.exception;

public class GetDataNotFoundException extends ServiceException {
    public GetDataNotFoundException(String message) {
		super(message);
		// TODO Auto-generated constructor stub
	}
	
    public GetDataNotFoundException(String message, Throwable cause) { // Add this for consistency
        super(message, cause);
    }
}
