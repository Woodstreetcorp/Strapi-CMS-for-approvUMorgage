export default {
  routes: [
    {
      method: 'GET',
      path: '/homepages',
      handler: 'homepage.find',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'GET',
      path: '/homepages/:id',
      handler: 'homepage.findOne',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'POST',
      path: '/homepages',
      handler: 'homepage.create',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'PUT',
      path: '/homepages/:id',
      handler: 'homepage.update',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'DELETE',
      path: '/homepages/:id',
      handler: 'homepage.delete',
      config: {
        policies: [],
        middlewares: [],
      },
    },
  ],
};
