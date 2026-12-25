declare function Component(metadata: object): ClassDecorator;

class UserService {}

@Component({ selector: 'app-user', template: '' })
export class UserComponent {
	constructor(readonly users: UserService) {}
}
