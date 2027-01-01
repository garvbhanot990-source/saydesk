# Add one file to the packaged server without patching its pinned source.
set(SAYDESK_PARENT "${CMAKE_CURRENT_LIST_DIR}/parent.cpp")
cmake_language(DEFER DIRECTORY "${CMAKE_SOURCE_DIR}" CALL target_sources
  ${SAYDESK_TARGET} PRIVATE "${SAYDESK_PARENT}")
