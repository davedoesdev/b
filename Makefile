TESTS = test/*.test.js
REPORTER = dot

build:
	npx parcel build

test:
	@NODE_ENV=test npx mocha \
		--reporter $(REPORTER) \
		--timeout 3s \
		--bail \
		$(TESTS)

examples:
	@node examples/main.js
	@node examples/suite/index.js

.PHONY: build test examples
