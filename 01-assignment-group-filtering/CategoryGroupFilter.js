var CategoryGroupFilter = Class.create();
CategoryGroupFilter.prototype = {
    initialize: function() {
    },

	getQualifier: function(current){

		var category = current.getValue('category');

		var ids = gs.getProperty('demo.groups.' + category);

		if(!ids){

			return 'active=true';
		}

		return 'active=true^sys_idIN'+ids;

	},
	
    type: 'CategoryGroupFilter'
};
