# JavaScript drills with Bun: drills/javascript/<topic>/
#
# Test every topic:
#   make test
#
# One whole topic:
#   make variables
#   make math | strings | arrays | conditionals | loops | functions | objects
#
# One single task (number 01–11):
#   make variables-task-03
#   make arrays-task-01
#
# Note: "make test variables" runs "test" and then "variables".
# For one topic only: make variables

TOPICS := variables math strings arrays conditionals loops functions objects

.PHONY: test help new-exercise new-quiz test-task test-sql site catalog check-path aip-test lab-recover lab-status lab-audit $(TOPICS)

help:
	@echo "make test              — every drill topic"
	@echo "make variables         — only variables/ (same for math, strings, …)"
	@echo "make variables-task-03 — one task (01–11) of a topic"
	@echo "make new-exercise STUDENT=becky SUBJECT=computer-science NUMBER=05 TITLE=\"Loops\" TASKS=\"Times table, Guess the number\" [LANGUAGE=Java]"
	@echo "make new-quiz STUDENT=becky SUBJECT=staatsrecht [NUMBER=01 TITLE=\"Einführung und der Begriff des Staates\"]"
	@echo "make test-task TASK=04_2 [PART=a] [STUDENT=becky] [SUBJECT=java] [SOLUTION=1] — run a student task's tests.json"
	@echo "make test-sql TASK=01_1 [STUDENT=kevin] [SUBJECT=sql] [SOLUTION=1] — run a student SQL task (answer.sql)"
	@echo "make catalog           — rewrite the generated parts of hub/index.html"
	@echo "make check-path        — check hub/path.mjs (ids, retired ids, links)"
	@echo "make site              — check the path, build dist/site, check every link"
	@echo "make aip-test          — AIP-C01 app tests"
	@echo "make lab-status        — read-only lab stack status"
	@echo "make lab-recover       — confirmed lab recovery (no AWS call without approval)"

test:
	bun test ./drills/javascript/

$(TOPICS):
	bun test ./drills/javascript/$@/

variables-task-%:
	bun test ./drills/javascript/variables/tasks.test.js --test-name-pattern variables-task-$*

math-task-%:
	bun test ./drills/javascript/math/tasks.test.js --test-name-pattern math-task-$*

strings-task-%:
	bun test ./drills/javascript/strings/tasks.test.js --test-name-pattern strings-task-$*

arrays-task-%:
	bun test ./drills/javascript/arrays/tasks.test.js --test-name-pattern arrays-task-$*

conditionals-task-%:
	bun test ./drills/javascript/conditionals/tasks.test.js --test-name-pattern conditionals-task-$*

loops-task-%:
	bun test ./drills/javascript/loops/tasks.test.js --test-name-pattern loops-task-$*

functions-task-%:
	bun test ./drills/javascript/functions/tasks.test.js --test-name-pattern functions-task-$*

objects-task-%:
	bun test ./drills/javascript/objects/tasks.test.js --test-name-pattern objects-task-$*

# New exercise sheet with its tasks for a student
# (students/<name>/<subject>/exercises/exercise-<NN>-<title>/task-<NN>-<k>-<title>/)
# The same NUMBER again adds tasks to the existing exercise.
new-exercise:
	node students/scripts/new-exercise.mjs --student "$(STUDENT)" --subject "$(SUBJECT)" --number "$(NUMBER)" \
		--title "$(TITLE)" --tasks "$(TASKS)" $(if $(SLUG),--slug "$(SLUG)") $(if $(LANGUAGE),--language "$(LANGUAGE)")

# Lecture quiz shelf, or one lecture, for a student
# (students/<name>/<subject>/quizzes/quiz-<NN>-<title>/quiz.json)
new-quiz:
	node students/scripts/new-quiz.mjs --student "$(STUDENT)" --subject "$(SUBJECT)" \
		$(if $(NUMBER),--number "$(NUMBER)") $(if $(TITLE),--title "$(TITLE)")

# Tests of one student task (its tests.json) on my-solution/, or on solution/ with SOLUTION=1
test-task:
	@node students/scripts/test-task.mjs "$(TASK)" $(if $(PART),--part "$(PART)") $(if $(STUDENT),--student "$(STUDENT)") $(if $(SUBJECT),--subject "$(SUBJECT)") \
		$(if $(MAIN),--main "$(MAIN)") $(if $(SOLUTION),--solution)

# Tests of one student SQL task (setup.sql + answer.sql) on my-solution/, or solution/ with SOLUTION=1
test-sql:
	@node students/scripts/test-sql.mjs "$(TASK)" $(if $(STUDENT),--student "$(STUDENT)") $(if $(SUBJECT),--subject "$(SUBJECT)") \
		$(if $(SOLUTION),--solution)

# Website: check the path, refresh the landing page, build dist/site, check links (same as Vercel)
catalog:
	node hub/scripts/catalog.mjs

check-path:
	node hub/scripts/check-path.mjs

aip-test:
	node tracks/certifications/aws-genai-pro/scripts/tests/run.mjs

lab-status:
	node tracks/certifications/aws-genai-pro/scripts/tools/aws/recovery/lab-status.mjs

lab-audit:
	node tracks/certifications/aws-genai-pro/scripts/tools/aws/recovery/lab-audit.mjs

lab-recover:
	node tracks/certifications/aws-genai-pro/scripts/tools/aws/recovery/lab-recover.mjs $(STACK)

site:
	node tracks/certifications/aws-genai-pro/scripts/tests/run.mjs
	node --test hub/quiz/*.test.mjs
	node --test hub/exam/*.test.mjs
	node hub/scripts/check-path.mjs
	node hub/scripts/build-site.mjs
	node hub/scripts/check-links.mjs
