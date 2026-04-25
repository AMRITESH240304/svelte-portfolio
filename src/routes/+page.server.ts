import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async () => {
  return {
    time: new Date().toISOString()
  };
};

export const actions: Actions = {
  default: async ({ request }) => {
    const data = await request.formData();
    const name = data.get('name');

    return {
      success: true,
      name
    };
  }
};