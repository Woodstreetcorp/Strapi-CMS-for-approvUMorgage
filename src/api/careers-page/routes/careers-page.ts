export default {
  routes: [
    {
      method: 'GET',
      path: '/careers-pages',
      handler: 'api::careers-page.careers-page.find',
    },
    {
      method: 'GET',
      path: '/careers-pages/:id',
      handler: 'api::careers-page.careers-page.findOne',
    },
  ],
};