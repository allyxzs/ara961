.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara961 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara961 demo

grafico:
	./bin/ara961 grafico assets/grafico.svg

serve:
	./bin/ara961 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara961 grafico /tmp/ara961-grafico-check.svg
	diff assets/grafico.svg /tmp/ara961-grafico-check.svg
	./bin/ara961 demo > /dev/null
	./bin/ara961 dimensionar exemplo/cenario.json > /dev/null

clean:
	rm -rf node_modules dist
