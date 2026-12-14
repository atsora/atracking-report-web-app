// Copyright (C) 2009-2023 Lemoine Automation Technologies
// Copyright (C) 2023 Atsora Solutions
//
// SPDX-License-Identifier: EPL-2.0

package eu.atsora.tracking.reporting.messages;

import java.util.Locale;
import java.util.ResourceBundle;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import eu.atsora.tracking.reporting.util.Utils;

public class I18nPulseReporting {

	/**
	 * Same as getString, with {0} replaced by a value
	 */
	public static String getString(String key, Locale locale, String value) {
		return getString(key, locale).replace("{0}", value);
	}

	static Logger logger = LogManager.getLogger(I18nPulseReporting.class.getName());

	public static String getString(String key, Locale locale) {
		try {
			ResourceBundle messages = ResourceBundle
					.getBundle(
							"eu.atsora.tracking.reporting.messages.messages",
							locale);
			return messages.getString(key);
		} catch (Exception e) {
			logger.error("keyword : " + key+"\n"+Utils.getStackTraceAsString(e));
			return "???"+key+"???";
		} 
	}
}
