const label = String(Math.random());

export default {
	title: `Button/${label}`,
	component: () => null,
};

export const Primary = {
	args: { label },
};
