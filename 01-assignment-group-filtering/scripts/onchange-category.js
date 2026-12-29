function onChange(control, oldValue, newValue, isLoading, isTemplate) {
	
   if (isLoading) {
      return;
   }

	// Clear the old group on every category change, including None

		g_form.clearValue('assignment_group');

}
