// Copyright (C) 2009-2023 Lemoine Automation Technologies
// Copyright (C) 2023 Atsora Solutions
//
// SPDX-License-Identifier: EPL-2.0

package eu.atsora.tracking.reporting.domain;

import java.io.Serializable;
import java.util.LinkedHashMap;

public class GroupParameter implements Serializable, Comparable<GroupParameter>
{
  private static final long serialVersionUID = -4811340327779978450L;

  // name of group of parameters
  String _name;
  public String getName() { return _name; }

  // Display name of group
  String _displayName;
  public String getDisplayName() { return _displayName; }
  public void setDisplayName(String displayName) { _displayName = displayName; }

  // Text used to label group of parameters
  String _promptText;
  public String getPromptText() { return (_promptText != null && !_promptText.trim().isEmpty()) ? _promptText : _displayName; }
  public void setPromptText(String promptText) { _promptText = promptText; }

  // Type of the group of parameter, which give display form of this group of parameters
  String _displayForm;
  public String getDisplayForm() { return _displayForm; }

  // True if the group should be hidden
  boolean _isHidden;
  public boolean isHidden() { return _isHidden; }

  // Help Text
  String _helpText;
  public String helpText() { return _helpText; }
  public String getHelpText() { return _helpText; }
  public void setHelpText(String helpText) { _helpText = helpText; }

  /**
   * Map scalar parameter's name with ReportParameter instance It concern scalar
   * parameter belonging to this group
   */
  LinkedHashMap<String, ScalarParameter> _scalarParameterMap;
  public LinkedHashMap<String, ScalarParameter> getScalarParameterMap() { return _scalarParameterMap; }
  public ScalarParameter getScalarParameter(String index) { return _scalarParameterMap.get(index); }

  public GroupParameter(String name, String displayForm, boolean isHidden)
  {
    _name = name;
    _displayForm = displayForm;
    _isHidden = isHidden;
    _scalarParameterMap = new LinkedHashMap<String, ScalarParameter>();
  }

  public GroupParameter(GroupParameter gp)
  {
    // Copy properties
    _name = gp._name;
    _displayName = gp._displayName;
    _promptText = gp._promptText;
    _displayForm = gp._displayForm;
    _isHidden = gp._isHidden;

    // Copy the parameter list
    _scalarParameterMap = new LinkedHashMap<String, ScalarParameter>(gp._scalarParameterMap.size());
    for (String key : gp._scalarParameterMap.keySet())
      _scalarParameterMap.put(new String(key), new ScalarParameter(gp._scalarParameterMap.get(key)));
  }

  public int compareTo(GroupParameter groupParam)
  {
    return _name.compareTo(groupParam._name);
  }

  @Override
  public String toString()
  {
    return "GroupParameter [name=" + _name + ", displayName=" + _displayName + ", displayForm=" +
      _displayForm + ", scalarParameterMap=" + _scalarParameterMap + "]";
  }
}
